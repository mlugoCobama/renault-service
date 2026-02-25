import { Component, ElementRef, ViewChild } from '@angular/core';
import SignaturePad from 'signature_pad';
import { ModalController } from '@ionic/angular';


@Component({
  selector: 'app-modal-firma',
  templateUrl: 'modal-firma.component.html',
})
export class ModalFirmaComponent {
  
  @ViewChild('canvas') canvasEl!: ElementRef;
  
  public signatureNeeded!: boolean;
  public signaturePad!: SignaturePad;
  public signatureImg!: string;
  public isDisable: boolean = true;

  public isChecked: boolean = false;

  public isSignature: boolean = false;

  constructor(private modalCtrl: ModalController) {}

  ngAfterViewInit() {
    this.signaturePad = new SignaturePad(this.canvasEl.nativeElement);
  }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  confirm() {
    return this.modalCtrl.dismiss(this.signatureImg, 'confirm');
  }

  public checkboxClick(e: any){
    if (e.currentTarget.checked) {
      this.isChecked = true;
    } else {
      this.isChecked = false;
    }
    this.validate();    
  }

  public signaturaPadChange(e:any) {
    const base64Data = this.signaturePad.toDataURL();
    this.signatureImg = base64Data;
    this.signatureNeeded = this.signaturePad.isEmpty();

    if (!this.signatureNeeded) {
      this.signatureNeeded = false;
      this.isSignature = true;
    } else {
      this.signatureNeeded = true;
      this.isSignature = false;
    }

    this.validate();
  }

  private validate() {

    if ( this.isChecked &&  this.isSignature) {
      this.isDisable = false;
    } else {
      this.isDisable = true;
    }

  }

  startDrawing(event: Event) {
    // works in device not in browser
  }

  moved(event: Event) {
    // works in device not in browser
  }

  clearPad() {
    this.signaturePad.clear();
    this.isDisable = true;
  }
}
