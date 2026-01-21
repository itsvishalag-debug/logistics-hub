// In-memory data store for when MongoDB is not available
let users = {};
let loadingData = [];
let nextLoadId = 1;

export const memoryStore = {
  // User operations
  findUser: (phoneNumber) => {
    return users[phoneNumber] || null;
  },

  saveUser: (phoneNumber, userData) => {
    users[phoneNumber] = {
      phoneNumber,
      ...userData,
      _id: phoneNumber
    };
    return users[phoneNumber];
  },

  // Loading data operations
  getAllLoads: () => {
    return loadingData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  searchLoads: (query) => {
    const { search, startLocation, endLocation } = query;
    
    return loadingData.filter(item => {
      let matches = true;

      if (search) {
        matches = matches && (
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.phoneNumber.includes(search)
        );
      }

      if (startLocation) {
        matches = matches && item.startLocation.toLowerCase().includes(startLocation.toLowerCase());
      }

      if (endLocation) {
        matches = matches && item.endLocation.toLowerCase().includes(endLocation.toLowerCase());
      }

      return matches;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  addLoad: (loadData) => {
    const newLoad = {
      _id: `load_${nextLoadId++}`,
      ...loadData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    loadingData.push(newLoad);
    return newLoad;
  },

  updateLoad: (loadId, updateData) => {
    const index = loadingData.findIndex(item => item._id === loadId);
    if (index !== -1) {
      loadingData[index] = {
        ...loadingData[index],
        ...updateData,
        updatedAt: new Date()
      };
      return loadingData[index];
    }
    return null;
  },

  deleteLoad: (loadId) => {
    const index = loadingData.findIndex(item => item._id === loadId);
    if (index !== -1) {
      loadingData.splice(index, 1);
      return true;
    }
    return false;
  }
};
