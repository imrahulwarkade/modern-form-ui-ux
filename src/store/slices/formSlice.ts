import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FormState {
  currentStep: number;
  data: {
    fullName: string;
    phoneNumber: string;
    age: string;
    sex: string;
    weight: string;
    height: string;
  };
  errors: Record<string, string>;
}

const initialState: FormState = {
  currentStep: 0,
  data: {
    fullName: "",
    phoneNumber: "",
    age: "",
    sex: "",
    weight: "",
    height: "",
  },
  errors: {},
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updateField: (
      state,
      action: PayloadAction<{ field: keyof FormState["data"]; value: string }>
    ) => {
      state.data[action.payload.field] = action.payload.value;
    },
    nextStep: (state) => {
      state.currentStep += 1;
    },
    prevStep: (state) => {
      if (state.currentStep > 0) {
        state.currentStep -= 1;
      }
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    resetForm: () => initialState,
  },
});

export const { updateField, nextStep, prevStep, setStep, resetForm } = formSlice.actions;
export default formSlice.reducer;
