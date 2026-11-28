import { APIClient } from "../../helpers/apiHelper";

const api = new APIClient();

async function getAssets(queryData) {
  const { limit, page, sortBy, type } = queryData;
  try {
    const response = await api.get(
      `/asset/?limit=${limit}&sortBy=${sortBy}&page=${page}&type=${type}`,
    );

    // console.log(response);

    return { data: response.data, pagination: response.pagination };
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch asset. Try again later.";

    throw new Error(message);
  }
}

async function getAssetInfo(queryParam) {
  const { assetId, name, symbol } = queryParam;
  try {
    const response = await api.get(
      `/asset/${assetId}`, //?assetId=${assetId}&symbol=${symbol}&name=${name}
    );
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch asset info. Try again later.";

    throw new Error(message);
  }
}

async function searchAsset(formData) {
  const { query } = formData;
  try {
    const response = await api.get(`/asset/search/?query=${query}`);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch asset info. Try again later.";

    throw new Error(message);
  }
}

export { getAssetInfo, getAssets, searchAsset };
