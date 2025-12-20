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
