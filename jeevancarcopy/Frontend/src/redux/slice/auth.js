import { createSlice } from "@reduxjs/toolkit";
import {
  getUser,
  logOut,
  signInUser,
  registerStaff,
  getAllDoctors,
  getDoctorsBySpecialty,
  updateDoctor,
} from "../action/auth";

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    isLoading: false,
    authData: null,
    isError: null,
    registerMessage: null,
    registerError: null,
    doctors: [],
    doctorsLoading: false,
  },
  reducers: {
    clearRegisterStaffError: (state) => {
      state.registerError = null;
    },
    clearRegisterStaffMsg: (state) => {
      state.registerMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(signInUser.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(signInUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.authData = action.payload.user;
    });
    builder.addCase(signInUser.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = action.error.message;
    });
    builder.addCase(getUser.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.authData = action.payload.user;
    });
    builder.addCase(getUser.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = action.error.message;
    });
    builder.addCase(logOut.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(logOut.fulfilled, (state, action) => {
      state.isLoading = false;
      state.authData = null;
    });
    builder.addCase(logOut.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = action.error.message;
    });
    builder.addCase(registerStaff.pending, (state) => {
      state.isLoading = true;
      state.registerError = null;
    });
    builder.addCase(registerStaff.fulfilled, (state, action) => {
      state.isLoading = false;
      state.registerMessage = "Staff registered successfully!";
    });
    builder.addCase(registerStaff.rejected, (state, action) => {
      state.isLoading = false;
      state.registerError = action.error.message;
    });
    builder.addCase(getAllDoctors.pending, (state) => {
      state.doctorsLoading = true;
    });
    builder.addCase(getAllDoctors.fulfilled, (state, action) => {
      state.doctorsLoading = false;
      state.doctors = action.payload.doctors;
    });
    builder.addCase(getAllDoctors.rejected, (state, action) => {
      state.doctorsLoading = false;
      state.isError = action.error.message;
    });
    builder.addCase(getDoctorsBySpecialty.pending, (state) => {
      state.doctorsLoading = true;
    });
    builder.addCase(getDoctorsBySpecialty.fulfilled, (state, action) => {
      state.doctorsLoading = false;
      state.doctors = action.payload.doctors;
    });
    builder.addCase(getDoctorsBySpecialty.rejected, (state, action) => {
      state.doctorsLoading = false;
      state.isError = action.error.message;
    });
    builder.addCase(updateDoctor.pending, (state) => {
      state.doctorsLoading = true;
    });
    builder.addCase(updateDoctor.fulfilled, (state, action) => {
      state.doctorsLoading = false;
      const updatedDoctor = action.payload.doctor;
      state.doctors = state.doctors.map((doc) =>
        doc._id === updatedDoctor._id ? updatedDoctor : doc
      );
    });
    builder.addCase(updateDoctor.rejected, (state, action) => {
      state.doctorsLoading = false;
      state.isError = action.error.message;
    });
  },
});

export const { clearRegisterStaffError, clearRegisterStaffMsg } =
  authSlice.actions;
