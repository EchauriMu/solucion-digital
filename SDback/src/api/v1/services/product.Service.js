<<<<<<< HEAD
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
=======
const Product = require('../models/productModel');

// GET ALL con paginacion
const getAllProducts = async (queryParams) => {
  try {
    const page = parseInt(queryParams.page) || 1;
    const limit = Math.min(parseInt(queryParams.limit) || 10, 100);
    const search = queryParams.search || '';
    const category = queryParams.category || '';
    const brand = queryParams.brand || '';
    const stock = queryParams.stock;
    const sortBy = queryParams.sort || 'createdAt';
    const order = queryParams.order === 'asc' ? 1 : -1;

    const filters = {};

    if (search) {
      filters.$or = [
        { title: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      filters.category = category;
    }

    if (brand) {
      filters.brand = brand;
    }

    if (stock !== undefined) {
      filters.stock = stock === 'true' || stock === true;
    }

    const skip = (page - 1) * limit;
    const sortOptions = {};
    sortOptions[sortBy] = order;

    const [products, totalItems] = await Promise.all([
      Product.find(filters)
        .select('-__v')
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filters)
    ]);

    const totalPages = Math.ceil(totalItems / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return {
      success: true,
      data: {
        products,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems,
          itemsPerPage: limit,
          hasNextPage,
          hasPrevPage
        }
      }
    };

  } catch (error) {
    throw new Error(`Error al obtener productos: ${error.message}`);
  }
};

// GET por ID
const getProductById = async (productId) => {
  try {
    const product = await Product.findById(productId)
      .select('-__v')
      .lean();

    if (!product) {
      return {
        success: false,
        message: 'Producto no encontrado'
      };
    }

    return {
      success: true,
      data: product
    };

  } catch (error) {
    if (error.kind === 'ObjectId') {
      return {
        success: false,
        message: 'ID de producto inválido'
      };
    }
    throw new Error(`Error al obtener producto: ${error.message}`);
  }
};

module.exports = {
  getAllProducts,
  getProductById
};
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
