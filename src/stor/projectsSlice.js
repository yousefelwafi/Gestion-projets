import { createSlice, createAsyncThunk, configureStore } from "@reduxjs/toolkit";
import axios from "axios";

// Création de l'API avec axios
const API = axios.create({
  baseURL: "http://localhost:2222"
});

// Actions asynchrones 
// Récupérer tous les projets
export const fetchProjects = createAsyncThunk(
  "projects/fetch",       
  async () => {
    const res = await API.get("/projects");
    return res.data;                        
  }
);

// Ajouter un nouveau projet
export const addProject = createAsyncThunk(
  "projects/add",
  async (project) => {
    const res = await API.post("/projects", project); 
    return res.data;                                
  }
);

// Mettre à jour un projet
export const updateProject = createAsyncThunk(
  "projects/update",
  async ({ id, project }) => {
    const res = await API.put(`/projects/${id}`, project);
    return res.data;                                       
  }
);

// Supprimer un projet
export const deleteProject = createAsyncThunk(
  "projects/delete",
  async (id) => {
    await API.delete(`/projects/${id}`); 
    return id;                           
  }
);

// Slice Redux 
const projectsSlice = createSlice({
  name: "projects",
  initialState: {
    items: [],     
    status: "idle", 
    error: null,    
  },
  reducers: {},     
  extraReducers: (builder) => {
    builder
   
      .addCase(fetchProjects.pending, (state) => {
        state.status = "loading"; 
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = "succeeded";   
        state.items = action.payload; 
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = "failed";     
        state.error = action.error.message; 
      })

      //  l'ajout d'un projet
      .addCase(addProject.fulfilled, (state, action) => {
        state.items.push(action.payload); 
      })

      //  la mise à jour d'un projet
      .addCase(updateProject.fulfilled, (state, action) => {
        const idx = state.items.findIndex((element) => element.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload; 
      })

      // la suppression d'un projet
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload); 
      });
  },
});

// Configuration du store
const store = configureStore({
  reducer: {
    projects: projectsSlice.reducer 
  }
});

export default store;