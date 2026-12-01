import apiClient from "./axiosConfig.js";

/* 
    Get all ships depend if is user or admin with pagination
*/
export const getShips = async (filters) => {
  const params = {
    ...filters,
    search: filters.search || undefined,
    shipType: filters.shipType.length > 0 ? filters.shipType.join(",") : undefined,
    /* minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    isPublished: filters.isPublished,
    sortBy: filters.sortBy,
    order: filters.order,
    page: filters.page,
    limit: filters.limit, */
  };

  try {
    const res = await apiClient.get("/ships", { params });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* 
Get min and max price
*/
export const shipsMinMaxPrice = async () => {
  try {
    const res = await apiClient.get("/ships/price-bounds");
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* 
  Get all pending ship wating approval
*/
export const getPendingShips = async (filters) => {
  const params = {
    page: filters.page,
    limit: filters.limit,
  };

  try {
    const res = await apiClient.get("/ships/pending-ships", { params });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* 
  Single ship data by id
*/
export const getShip = async (id) => {
  try {
    const res = await apiClient(`/ships/${id}`);
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* 
    Create and edit ship data
*/

export const createEditShip = async (newData, id) => {
  try {
    const method = id ? "patch" : "post";
    const endpoint = id ? `/ships/${id}` : "/ships/create";

    const res = await apiClient[method](endpoint, newData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* 
  Delete ship by id
*/
export const deleteShip = async (id) => {
  try {
    const res = await apiClient.delete(`/ships/${id}`);
    return res;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* publish ship by id admin only */

export const publishShipApi = async (id, isPublished, userId) => {
  try {
    const response = await apiClient.patch(`/ships/${id}/publish`, {
      isPublished,
      userId,
    });
    return response;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};

/* 
  Update ship Listing Status 
*/

export const updateShipListsingStatus = async ({ shipId, status, rejectionReason }) => {
  console.log({ shipId, status, rejectionReason });
  try {
    const res = await apiClient.patch(`/ships/${shipId}/approval`, { status, rejectionReason });
    return res.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    throw new Error(message);
  }
};
