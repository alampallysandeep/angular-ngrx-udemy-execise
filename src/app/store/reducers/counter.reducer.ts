import { createReducer } from "@ngrx/store";

const counterInitialValue = 0; 

export const couterReducer = createReducer<Number>(counterInitialValue)