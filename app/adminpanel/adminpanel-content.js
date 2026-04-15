"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { Toast, useToast } from "@/components/ui/custom-toast";
import {
  Plus,
  Edit,
  Trash2,
  Package,
  Star,
  TrendingUp,
  X,
  ImageIcon,
  FileArchiveIcon as Compress,
  Home,
  Grid,
  Hash,
  RefreshCw,
} from "lucide-react";
import Image from "next/image";
import {
  validateImageFile,
  convertToBase64,
  compressImage,
  formatFileSize,
  shouldCompressImage,
} from "@/lib/image-utils";

const categories = ["قوارير مياه", "كوبونات", "اضافات مميزه"];

export default function AdminPanelContent() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [imageCompressing, setImageCompressing] = useState(false);
  const [originalFileSize, setOriginalFileSize] = useState(0);
  const [compressedFileSize, setCompressedFileSize] = useState(0);
  const [assigningOrders, setAssigningOrders] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState({
    isOpen: false,
    productId: null,
    productName: "",
  });
  const [deleteLoading, setDeleteLoading] = useState(false);
  const fileInputRef = useRef(null);
  const { showToast, ToastContainer } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    image: "",
    category: "",
    description: "",
    inStock: true,
    featured: false,
    bestSeller: false,
    displayOrder: "",
    showInFeaturedGrid: false,
    showInShowcase: false,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      showToast("حدث خطأ في تحميل المنتجات", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleAssignOrders = async () => {
    setAssigningOrders(true);
    try {
      const response = await fetch("/api/products/assign-orders", {
        method: "POST",
      });
      const result = await response.json();

      if (response.ok) {
        showToast(result.message, "success");
        await fetchProducts(); // Refresh the products list
      } else {
        showToast("حدث خطأ في تعيين الأرقام", "error");
      }
    } catch (error) {
      console.error("Error assigning orders:", error);
      showToast("حدث خطأ في تعيين الأرقام", "error");
    } finally {
      setAssigningOrders(false);
    }
  };

  // Handle image upload with compression
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file
    const validation = validateImageFile(file);
    if (!validation.isValid) {
      showToast(validation.errors.join("\n"), "error", 6000);
      return;
    }

    setImageUploading(true);
    setOriginalFileSize(file.size);

    try {
      let processedFile = file;

      // Compress image if it's too large
      if (shouldCompressImage(file, 2048)) {
        setImageCompressing(true);
        showToast("جاري ضغط الصورة لتحسين الأداء...", "info", 3000);
        processedFile = await compressImage(file, 1200, 1200, 0.85);
        setCompressedFileSize(processedFile.size);
        const compressionRatio = (
          (1 - processedFile.size / file.size) *
          100
        ).toFixed(1);
        showToast(
          `تم ضغط الصورة بنجاح! تم توفير ${compressionRatio}% من المساحة`,
          "success"
        );
      }

      // Convert to base64
      const base64 = await convertToBase64(processedFile);
      setFormData((prev) => ({ ...prev, image: base64 }));
      setImagePreview(base64);
      if (!shouldCompressImage(file, 2048)) {
        showToast("تم تحميل الصورة بنجاح!", "success");
      }
    } catch (error) {
      console.error("Error processing image:", error);
      showToast("حدث خطأ في معالجة الصورة", "error");
    } finally {
      setImageUploading(false);
      setImageCompressing(false);
    }
  };

  // Remove uploaded image
  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: "" }));
    setImagePreview("");
    setOriginalFileSize(0);
    setCompressedFileSize(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    showToast("تم حذف الصورة", "info");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate required fields
    if (
      !formData.name ||
      !formData.price ||
      !formData.category ||
      !formData.description
    ) {
      showToast("يرجى ملء جميع الحقول المطلوبة", "warning");
      return;
    }

    if (!formData.image) {
      showToast("يرجى تحميل صورة للمنتج", "warning");
      return;
    }

    try {
      const url = editingProduct
        ? `/api/products/${editingProduct.id}`
        : "/api/products";
      const method = editingProduct ? "PUT" : "POST";

      // Convert string numbers to integers
      const submitData = {
        ...formData,
        displayOrder: formData.displayOrder
          ? Number.parseInt(formData.displayOrder)
          : null,
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      if (response.ok) {
        await fetchProducts();
        setIsDialogOpen(false);
        resetForm();
        showToast(
          editingProduct ? "تم تحديث المنتج بنجاح!" : "تم إضافة المنتج بنجاح!",
          "success"
        );
      } else {
        const errorData = await response.json();
        showToast(
          `حدث خطأ في العملية: ${errorData.error || "خطأ غير معروف"}`,
          "error"
        );
      }
    } catch (error) {
      console.error("Error:", error);
      showToast("حدث خطأ في العملية", "error");
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      image: product.image,
      category: product.category,
      description: product.description,
      inStock: product.inStock,
      featured: product.featured,
      bestSeller: product.bestSeller,
      displayOrder: product.displayOrder?.toString() || "",
      showInFeaturedGrid: product.showInFeaturedGrid || false,
      showInShowcase: product.showInShowcase || false,
    });
    setImagePreview(product.image);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (product) => {
    setDeleteConfirmation({
      isOpen: true,
      productId: product.id,
      productName: product.name,
    });
  };

  const handleDeleteConfirm = async () => {
    setDeleteLoading(true);
    try {
      const response = await fetch(
        `/api/products/${deleteConfirmation.productId}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        await fetchProducts();
        showToast("تم حذف المنتج بنجاح!", "success");
      } else {
        showToast("حدث خطأ في حذف المنتج", "error");
      }
    } catch (error) {
      console.error("Error:", error);
      showToast("حدث خطأ في حذف المنتج", "error");
    } finally {
      setDeleteLoading(false);
      setDeleteConfirmation({
        isOpen: false,
        productId: null,
        productName: "",
      });
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      image: "",
      category: "",
      description: "",
      inStock: true,
      featured: false,
      bestSeller: false,
      displayOrder: "",
      showInFeaturedGrid: false,
      showInShowcase: false,
    });
    setImagePreview("");
    setOriginalFileSize(0);
    setCompressedFileSize(0);
    setEditingProduct(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#E7267E] mx-auto"></div>
        <p className="mt-4 text-gray-600">جاري تحميل المنتجات...</p>
      </div>
    );
  }

  const productsWithoutNumbers = products.filter((p) => !p.displayOrder).length;

  return (
    <div className="space-y-6">
      {/* Toast Container */}
      <ToastContainer />

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={deleteConfirmation.isOpen}
        onClose={() =>
          setDeleteConfirmation({
            isOpen: false,
            productId: null,
            productName: "",
          })
        }
        onConfirm={handleDeleteConfirm}
        title="حذف المنتج"
        message={`هل أنت متأكد من حذف المنتج "${deleteConfirmation.productName}"؟ لا يمكن التراجع عن هذا الإجراء.`}
        confirmText="حذف المنتج"
        cancelText="إلغاء"
        type="danger"
        loading={deleteLoading}
      />

      {/* Warning for products without numbers */}
      {productsWithoutNumbers > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Hash className="h-5 w-5 text-yellow-600 ml-2" />
              <span className="text-yellow-800 font-semibold">
                يوجد {productsWithoutNumbers} منتج بدون رقم ترتيب
              </span>
            </div>
            <Button
              onClick={handleAssignOrders}
              disabled={assigningOrders}
              className="bg-yellow-600 hover:bg-yellow-700 text-white"
            >
              {assigningOrders ? (
                <>
                  <RefreshCw className="h-4 w-4 ml-2 animate-spin" />
                  جاري التعيين...
                </>
              ) : (
                <>
                  <Hash className="h-4 w-4 ml-2" />
                  تعيين أرقام تلقائياً
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-blue-600" />
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">
                  إجمالي المنتجات
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Star className="h-8 w-8 text-yellow-600" />
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">
                  المنتجات المميزة
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter((p) => p.featured).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">
                  الأكثر مبيعاً
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter((p) => p.bestSeller).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Grid className="h-8 w-8 text-purple-600" />
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">
                  السيكشن الاول
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter((p) => p.showInFeaturedGrid).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Home className="h-8 w-8 text-indigo-600" />
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">
                  السيكشن الثاني
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter((p) => p.showInShowcase).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Product Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">المنتجات</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={resetForm}
              className="bg-[#E7267E] hover:bg-[#d91a6e] text-white"
            >
              <Plus className="h-4 w-4 ml-2" />
              إضافة منتج جديد
            </Button>
          </DialogTrigger>
          <DialogContent
            className="max-w-4xl max-h-[90vh] overflow-y-auto"
            dir="rtl"
          >
            <DialogHeader>
              <DialogTitle className="flex items-center gap-4">
                {editingProduct ? (
                  <div className="flex items-center gap-3">
                    <span>تعديل المنتج</span>
                    {editingProduct.displayOrder ? (
                      <div className="bg-gradient-to-r from-[#E7267E] to-pink-600 text-white px-4 py-2 rounded-full font-bold text-lg flex items-center gap-2">
                        <Hash className="h-5 w-5" />
                        المنتج رقم {editingProduct.displayOrder}
                      </div>
                    ) : (
                      <div className="bg-gray-500 text-white px-4 py-2 rounded-full font-bold text-lg">
                        بدون رقم
                      </div>
                    )}
                  </div>
                ) : (
                  "إضافة منتج جديد"
                )}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Product Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">اسم المنتج</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="price">السعر (ريال)</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="category">الفئة</Label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="mt-1 flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <option value="">اختر الفئة</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="description">الوصف</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  className="mt-1"
                  rows={4}
                />
              </div>

              {/* Enhanced Image Upload Section */}
              <div>
                <Label htmlFor="image">صورة المنتج</Label>
                <div className="mt-1 space-y-4">
                  {/* Image Preview */}
                  {imagePreview && (
                    <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={imagePreview || "/placeholder.svg"}
                        alt="معاينة الصورة"
                        fill
                        className="object-contain"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={removeImage}
                        className="absolute top-2 right-2"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                      {/* File Size Info */}
                      {(originalFileSize > 0 || compressedFileSize > 0) && (
                        <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                          {compressedFileSize > 0 ? (
                            <div className="flex items-center gap-1">
                              <Compress className="h-3 w-3" />
                              <span>
                                {formatFileSize(originalFileSize)} →{" "}
                                {formatFileSize(compressedFileSize)}
                              </span>
                            </div>
                          ) : (
                            <span>{formatFileSize(originalFileSize)}</span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                  {/* Upload Button */}
                  <div className="flex items-center justify-center w-full">
                    <label
                      htmlFor="image-upload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {imageUploading ? (
                          <div className="text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#E7267E] mx-auto mb-2"></div>
                            {imageCompressing ? (
                              <p className="text-sm text-gray-600">
                                جاري ضغط الصورة...
                              </p>
                            ) : (
                              <p className="text-sm text-gray-600">
                                جاري تحميل الصورة...
                              </p>
                            )}
                          </div>
                        ) : (
                          <>
                            <ImageIcon className="w-8 h-8 mb-4 text-gray-500" />
                            <p className="mb-2 text-sm text-gray-500">
                              <span className="font-semibold">
                                اضغط لتحميل صورة
                              </span>{" "}
                              أو اسحب وأفلت
                            </p>
                            <p className="text-xs text-gray-500">
                              PNG, JPG, GIF حتى 25MB
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              سيتم ضغط الصور الكبيرة تلقائياً
                            </p>
                          </>
                        )}
                      </div>
                      <input
                        id="image-upload"
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={imageUploading}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Product Status */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input
                    type="checkbox"
                    id="inStock"
                    name="inStock"
                    checked={formData.inStock}
                    onChange={handleInputChange}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="inStock">متوفر</Label>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input
                    type="checkbox"
                    id="featured"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleInputChange}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="featured">منتج مميز</Label>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input
                    type="checkbox"
                    id="bestSeller"
                    name="bestSeller"
                    checked={formData.bestSeller}
                    onChange={handleInputChange}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="bestSeller">الأكثر مبيعاً</Label>
                </div>
              </div>

              {/* Display Control Section */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-6 text-gray-900 flex items-center gap-3">
                  <span>إعدادات العرض والترتيب</span>
                  {formData.displayOrder && (
                    <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      <Hash className="h-4 w-4" />
                      المنتج رقم {formData.displayOrder}
                    </div>
                  )}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Products Page Order */}
                  <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-700 flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      صفحة المنتجات
                    </h4>
                    <div>
                      <Label
                        htmlFor="displayOrder"
                        className="text-sm font-semibold"
                      >
                        رقم المنتج (1 = الأول)
                      </Label>
                      <Input
                        id="displayOrder"
                        name="displayOrder"
                        type="number"
                        min="1"
                        value={formData.displayOrder}
                        onChange={handleInputChange}
                        className="mt-1 text-center font-bold text-lg"
                        placeholder="رقم المنتج"
                      />
                      {formData.displayOrder && (
                        <p className="text-xs text-green-600 mt-1 font-medium">
                          ✓ سيظهر كالمنتج رقم {formData.displayOrder}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* First Section */}
                  <div className="space-y-4 bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <h4 className="font-medium text-purple-700 flex items-center gap-2">
                      <Grid className="h-5 w-5" />
                      السيكشن الاول
                    </h4>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <input
                        type="checkbox"
                        id="showInFeaturedGrid"
                        name="showInFeaturedGrid"
                        checked={formData.showInFeaturedGrid}
                        onChange={handleInputChange}
                        className="rounded border-gray-300 w-4 h-4"
                      />
                      <Label
                        htmlFor="showInFeaturedGrid"
                        className="text-sm font-medium"
                      >
                        عرض في السيكشن الاول
                      </Label>
                    </div>
                    {formData.showInFeaturedGrid && (
                      <div className="bg-white p-3 rounded border">
                        <p className="text-xs text-purple-600 mb-2 font-medium">
                          ✓ سيظهر في السيكشن الاول حسب رقم المنتج الأساسي
                        </p>
                        {formData.displayOrder && (
                          <p className="text-xs text-gray-600">
                            الترتيب: حسب رقم المنتج ({formData.displayOrder})
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Second Section */}
                  <div className="space-y-4 bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                    <h4 className="font-medium text-indigo-700 flex items-center gap-2">
                      <Home className="h-5 w-5" />
                      السيكشن الثاني
                    </h4>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <input
                        type="checkbox"
                        id="showInShowcase"
                        name="showInShowcase"
                        checked={formData.showInShowcase}
                        onChange={handleInputChange}
                        className="rounded border-gray-300 w-4 h-4"
                      />
                      <Label
                        htmlFor="showInShowcase"
                        className="text-sm font-medium"
                      >
                        عرض في السيكشن الثاني
                      </Label>
                    </div>
                    {formData.showInShowcase && (
                      <div className="bg-white p-3 rounded border">
                        <p className="text-xs text-indigo-600 mb-2 font-medium">
                          ✓ سيظهر في السيكشن الثاني حسب رقم المنتج الأساسي
                        </p>
                        {formData.displayOrder && (
                          <p className="text-xs text-gray-600">
                            الترتيب: حسب رقم المنتج ({formData.displayOrder})
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h5 className="font-semibold text-blue-800 mb-2">
                    كيف يعمل الترتيب:
                  </h5>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• رقم المنتج يحدد ترتيبه في صفحة المنتجات</li>
                    <li>
                      • في السيكشن الاول والثاني، المنتجات تظهر حسب رقم المنتج
                      الأساسي
                    </li>
                    <li>
                      • مثال: إذا اخترت المنتجات رقم 2، 4، 5 للسيكشن الاول،
                      ستظهر بهذا الترتيب
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="bg-[#E7267E] hover:bg-[#d91a6e] text-white"
                  disabled={imageUploading}
                >
                  {imageUploading
                    ? "جاري المعالجة..."
                    : editingProduct
                    ? "تحديث المنتج"
                    : "إضافة المنتج"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <Card key={product.id} className="overflow-hidden">
            {/* Card Header with Product Number */}
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {product.displayOrder ? (
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg flex items-center gap-2">
                      <Hash className="h-5 w-5" />#{product.displayOrder}
                    </div>
                  ) : (
                    <div className="bg-gray-400 text-white px-3 py-1 rounded-full text-sm font-bold">
                      بدون رقم
                    </div>
                  )}
                </div>
                <div className="flex gap-1 flex-wrap">
                  {product.featured && (
                    <Badge className="bg-[#E7267E] text-white text-xs">
                      مميز
                    </Badge>
                  )}
                  {product.bestSeller && (
                    <Badge className="bg-orange-500 text-white text-xs">
                      الأكثر مبيعاً
                    </Badge>
                  )}
                  {!product.inStock && (
                    <Badge variant="destructive" className="text-xs">
                      غير متوفر
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>

            <div className="relative h-48 bg-gray-100">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-contain p-4"
              />

              {/* Section badges */}
              <div className="absolute bottom-2 right-2 flex gap-1">
                {product.showInFeaturedGrid && (
                  <Badge className="bg-purple-500 text-white text-xs">
                    سيكشن 1
                  </Badge>
                )}
                {product.showInShowcase && (
                  <Badge className="bg-indigo-500 text-white text-xs">
                    سيكشن 2
                  </Badge>
                )}
              </div>
            </div>

            <CardContent className="p-4">
              <h3 className="font-bold text-lg mb-2 line-clamp-2">
                {product.name}
              </h3>
              <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                {product.description}
              </p>
              <p className="text-[#E7267E] font-bold text-xl mb-2">
                {product.price} ريال
              </p>
              <p className="text-gray-500 text-sm mb-2">{product.category}</p>

              {/* Display order info */}
              <div className="text-xs text-gray-500 mb-4 space-y-1 bg-gray-50 p-2 rounded">
                <div className="font-semibold text-blue-600 flex items-center gap-1">
                  <Hash className="h-3 w-3" />
                  {product.displayOrder
                    ? `المنتج رقم: ${product.displayOrder}`
                    : "بدون رقم ترتيب"}
                </div>
                {product.showInFeaturedGrid && (
                  <div className="text-purple-600">✓ يظهر في السيكشن الاول</div>
                )}
                {product.showInShowcase && (
                  <div className="text-indigo-600">
                    ✓ يظهر في السيكشن الثاني
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEdit(product)}
                  className="flex-1"
                >
                  <Edit className="h-4 w-4 ml-1" />
                  تعديل
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDeleteClick(product)}
                  className="flex-1"
                >
                  <Trash2 className="h-4 w-4 ml-1" />
                  حذف
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-24 w-24 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            لا توجد منتجات
          </h3>
          <p className="text-gray-600">ابدأ بإضافة منتج جديد</p>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
