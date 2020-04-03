import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { QcModule } from '../qc/qc.module';
import { AppComponent } from './app.component';
import { DisplayComponent } from './display/display.component';
import { ReadComponent } from './read/read.component';

@NgModule({
    declarations: [AppComponent, ReadComponent, DisplayComponent],
    imports: [
        BrowserModule,
        FormsModule,
        QcModule,
        RouterModule.forRoot([
            { path: 'read', component: ReadComponent },
            { path: 'display', component: DisplayComponent }
        ])
    ],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule {}
