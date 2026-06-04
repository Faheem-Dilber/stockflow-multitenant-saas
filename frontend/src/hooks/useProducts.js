import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../store/slices/productSlice';

const useProducts = (params) => {
  const dispatch = useDispatch();
  const { products, loading, error, pagination } = useSelector(
    (state) => state.products
  );

  const paramsString = JSON.stringify(params);

    useEffect(() => {
        dispatch(fetchProducts(params));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dispatch, paramsString]);

  const handleCreate = (data) => dispatch(createProduct(data));
  const handleUpdate = (id, data) => dispatch(updateProduct({ id, data }));
  const handleDelete = (id) => dispatch(deleteProduct(id));

  return {
    products,
    loading,
    error,
    pagination,
    handleCreate,
    handleUpdate,
    handleDelete,
  };
};

export default useProducts;