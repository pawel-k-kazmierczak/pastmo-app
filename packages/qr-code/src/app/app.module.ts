import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { QcModule } from '../qc/qc.module';
import { QrReadComponent } from '../qc/qr-read/qr-read.component';
import { AppComponent } from './app.component';

@NgModule({
    declarations: [AppComponent],
    imports: [BrowserModule, QcModule, RouterModule.forRoot([{ path: '', component: QrReadComponent }])],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule {}
