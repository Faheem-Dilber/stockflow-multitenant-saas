import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from '../store/slices/customerSlice';

const useCustomers = (params) => {
  const dispatch = useDispatch();
  const { customers, loading, error, pagination } = useSelector(
    (state) => state.customers
  );

  const paramsString = JSON.stringify(params);

    useEffect(() => {
        dispatch(fetchCustomers(params));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dispatch, paramsString]);

  const handleCreate = (data) => dispatch(createCustomer(data));
  const handleUpdate = (id, data) => dispatch(updateCustomer({ id, data }));
  const handleDelete = (id) => dispatch(deleteCustomer(id));

  return {
    customers,
    loading,
    error,
    pagination,
    handleCreate,
    handleUpdate,
    handleDelete,
  };
};

export default useCustomers;