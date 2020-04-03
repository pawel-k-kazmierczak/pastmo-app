import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { QrReadComponent } from './qr-read/qr-read.component';

@NgModule({
    declarations: [QrReadComponent],
    imports: [CommonModule, ZXingScannerModule],
    exports: [QrReadComponent]
})
export class QcModule {}
