import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { isDevMode } from '@angular/core';
import { couterReducer } from './app/store/reducers/counter.reducer';

bootstrapApplication(AppComponent, {
    providers: [
        provideStore(
            {
                counterValue: couterReducer
            }
        ), 
        provideEffects(), 
        provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
    ]
});
