import { getProductsCollection } from './mongodb';
import { ObjectId } from 'mongodb';

export async function getAllProducts() {
  try {
    const productsCollection = await getProductsCollection();
    const products = await productsCollection
      .find({})
      .sort({ displayOrder: 1, createdAt: 1 })
      .toArray();
    
    // Transform _id to id for frontend compatibility
    return products.map(product => ({
      ...product,
      id: product._id.toString()
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductById(id) {
  try {
    const productsCollection = await getProductsCollection();
    const product = await productsCollection.findOne({ _id: new ObjectId(id) });
    if (product) {
      return {
        ...product,
        id: product._id.toString()
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function getFeaturedProducts() {
  try {
    const productsCollection = await getProductsCollection();
    const products = await productsCollection
      .find({ showInFeaturedGrid: true })
      .sort({ displayOrder: 1, createdAt: 1 })
      .toArray();
    
    return products.map(product => ({
      ...product,
      id: product._id.toString()
    }));
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
}

export async function getShowcaseProducts() {
  try {
    const productsCollection = await getProductsCollection();
    const products = await productsCollection
      .find({ showInShowcase: true })
      .sort({ displayOrder: 1, createdAt: 1 })
      .toArray();
    
    return products.map(product => ({
      ...product,
      id: product._id.toString()
    }));
  } catch (error) {
    console.error("Error fetching showcase products:", error);
    return [];
  }
}

export async function getProductsByCategory(category) {
  try {
    if (category === "الكل") {
      return await getAllProducts();
    }

    const productsCollection = await getProductsCollection();
    const products = await productsCollection
      .find({ category: category })
      .sort({ displayOrder: 1, createdAt: 1 })
      .toArray();
    
    return products.map(product => ({
      ...product,
      id: product._id.toString()
    }));
  } catch (error) {
    console.error("Error fetching products by category:", error);
    return [];
  }
}

export async function getNextDisplayOrder() {
  try {
    const productsCollection = await getProductsCollection();
    const lastProduct = await productsCollection
      .findOne(
        { displayOrder: { $ne: null } },
        { sort: { displayOrder: -1 } }
      );
    return (lastProduct?.displayOrder || 0) + 1;
  } catch (error) {
    console.error("Error getting next display order:", error);
    return 1;
  }
}

export async function createProduct(data) {
  try {
    const productsCollection = await getProductsCollection();
    
    // Auto-assign display order if not provided
    const displayOrder = data.displayOrder || (await getNextDisplayOrder());

    const productData = {
      name: data.name,
      price: parseFloat(data.price),
      image: data.image,
      category: data.category,
      description: data.description,
      inStock: data.inStock !== undefined ? data.inStock : true,
      featured: data.featured || false,
      bestSeller: data.bestSeller || false,
      displayOrder: displayOrder,
      showInFeaturedGrid: data.showInFeaturedGrid || false,
      showInShowcase: data.showInShowcase || false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await productsCollection.insertOne(productData);
    return { 
      ...productData, 
      _id: result.insertedId,
      id: result.insertedId.toString()
    };
  } catch (error) {
    console.error("Error creating product:", error);
    throw error;
  }
}

export async function updateProduct(id, data) {
  try {
    const productsCollection = await getProductsCollection();
    
    const updateData = {
      name: data.name,
      price: parseFloat(data.price),
      image: data.image,
      category: data.category,
      description: data.description,
      inStock: data.inStock,
      featured: data.featured,
      bestSeller: data.bestSeller,
      displayOrder: data.displayOrder,
      showInFeaturedGrid: data.showInFeaturedGrid,
      showInShowcase: data.showInShowcase,
      updatedAt: new Date()
    };

    const result = await productsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      throw new Error('Product not found');
    }

    return await getProductById(id);
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
}

export async function deleteProduct(id) {
  try {
    const productsCollection = await getProductsCollection();
    const result = await productsCollection.deleteOne({ _id: new ObjectId(id) });
    
    if (result.deletedCount === 0) {
      throw new Error('Product not found');
    }
    
    return true;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
}

// Function to assign display orders to existing products that don't have them
export async function assignDisplayOrdersToExistingProducts() {
  try {
    const productsCollection = await getProductsCollection();
    
    const productsWithoutOrder = await productsCollection
      .find({ displayOrder: null })
      .sort({ createdAt: 1 })
      .toArray();

    const nextOrder = await getNextDisplayOrder();

    for (let i = 0; i < productsWithoutOrder.length; i++) {
      await productsCollection.updateOne(
        { _id: productsWithoutOrder[i]._id },
        { $set: { displayOrder: nextOrder + i } }
      );
    }

    return productsWithoutOrder.length;
  } catch (error) {
    console.error("Error assigning display orders:", error);
    throw error;
  }
}