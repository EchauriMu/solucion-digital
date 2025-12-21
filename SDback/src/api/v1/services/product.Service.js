import Product from '../models/productModel.js';
import { uploadImageStream, deleteImage } from '../../../config/cloudinary.config.js';

export const createProductService = async (productData, imageBuffer) => {
  try {
    // 1. Upload image to Cloudinary
    const uploadResult = await uploadImageStream(imageBuffer);
    
    // 2. Add image URL to product data
    productData.image_url = uploadResult.secure_url;

    // 3. Create product in DB
    const newProduct = new Product(productData);
    await newProduct.save();

    return newProduct;
  } catch (error) {
    console.error("❌ Error in createProductService:", error.message);
    throw new Error("Error creating product");
  }
};

export const updateProductService = async (id, productData, imageBuffer) => {
    try {
      const product = await Product.findById(id);
      if (!product) {
        return { error: 'Product not found', status: 404 };
      }
  
      // If a new image is provided, upload it and delete the old one
      if (imageBuffer) {
        // Delete old image from Cloudinary
        if (product.image_url) {
          const publicId = product.image_url.split('/').pop().split('.')[0];
          await deleteImage(publicId);
        }
  
        // Upload new image
        const uploadResult = await uploadImageStream(imageBuffer);
        productData.image_url = uploadResult.secure_url;
      }
  
      const updatedProduct = await Product.findByIdAndUpdate(id, productData, { new: true });
      return updatedProduct;
    } catch (error) {
      console.error("❌ Error in updateProductService:", error.message);
      throw new Error("Error updating product");
    }
  };

export const deleteProductService = async (id) => {
    try {
      const product = await Product.findById(id);
      if (!product) {
        return { error: 'Product not found', status: 404 };
      }
  
      // Delete image from Cloudinary
      if (product.image_url) {
        const publicIdWithFolder = product.image_url.split('/products/')[1].split('.')[0];
        const publicId = `products/${publicIdWithFolder}`;
        await deleteImage(publicId);
      }
  
      await Product.findByIdAndDelete(id);
  
      return { message: 'Product deleted successfully' };
    } catch (error) {
      console.error("❌ Error in deleteProductService:", error.message);
      throw new Error("Error deleting product");
    }
  };

// src/api/v1/services/product.Service.js

export const getProductsService = async (options) => {
  try {
    const { page = 1, limit = 10, sortBy = '_id', sortOrder = 'desc', search } = options;

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    let query = {};
    if (search) {
      query = { $text: { $search: search } };
    }

    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const products = await Product.find(query)
      .select('_id sku title price currency image_url stock')
      .sort(sort)
      .skip(skip)
      .limit(limitNum)
      .lean();

    const total = await Product.countDocuments(query);

    return {
      products,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      total,
    };
  } catch (error) {
    console.error("❌ Error in getProductsService:", error.message);
    throw new Error("Internal server error");
  }
};

export const getAllProductsSimpleService = async () => {
  try {
    const products = await Product.find({})
      .select('_id sku title price image_url stock currency')
      .lean();
    return products;
  } catch (error) {
    console.error("❌ Error in getAllProductsSimpleService:", error.message);
    throw new Error("Internal server error");
  }
};
export const getProductByIdService = async (id) => {
  try {
    const product = await Product.findById(id).lean();
    if (!product) {
      return { error: "Product not found", status: 404 };
    }
    return product;
  } catch (error) {
    console.error("❌ Error in getProductByIdService:", error.message);
    // Handle cases like invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return { error: "Invalid product ID format", status: 400 };
    }
    throw new Error("Internal server error");
  }
};
