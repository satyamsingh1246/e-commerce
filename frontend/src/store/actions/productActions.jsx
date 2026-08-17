import api, { fakestoreApi } from '../../api/axios'
import { loadproduct } from '../reducers/productSlice'

export const asyncgetproducts = () => async (dispatch) => {
  try {
    const [fakeStoreResponse, localProductsResponse] = await Promise.all([
      fakestoreApi.get('/products'),
      api.get('/products')
    ])

    const localProducts = Array.isArray(localProductsResponse.data)
      ? localProductsResponse.data.filter((item) => item.createdBy)
      : []

    const mergedProducts = [
      ...(Array.isArray(fakeStoreResponse.data) ? fakeStoreResponse.data : []),
      ...localProducts,
    ]

    dispatch(loadproduct(mergedProducts))
    return mergedProducts
  } catch (error) {
    dispatch(loadproduct([]))
    throw error
  }
}
