import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchOrders,
  createOrder,
  updateOrderStatus,
} from '../store/slices/orderSlice';

const useOrders = (params) => {
  const dispatch = useDispatch();
  const { orders, loading, error, pagination } = useSelector(
    (state) => state.orders
  );

  const paramsString = JSON.stringify(params);

    useEffect(() => {
        dispatch(fetchOrders(params));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dispatch, paramsString]);

  const handleCreate = (data) => dispatch(createOrder(data));
  const handleStatusUpdate = (id, status) =>
    dispatch(updateOrderStatus({ id, status }));

  return {
    orders,
    loading,
    error,
    pagination,
    handleCreate,
    handleStatusUpdate,
  };
};

export default useOrders;