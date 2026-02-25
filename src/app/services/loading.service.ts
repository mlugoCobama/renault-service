import { Injectable } from '@angular/core';
import { LoadingController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  constructor(
    private loading: LoadingController,
  ) { }

  public async showSpinner() {
    let loadingUI = await this.loading.create({
      // "bubbles" ｜ "circles" ｜ "circular" ｜ "crescent" ｜ "dots" ｜ "lines" ｜ "lines-sharp" ｜ "lines-sharp-small" ｜ "lines-small" ｜ undefined
      spinner: "lines-sharp",
      // "ios" | "md"
      mode: "ios",
    })
    await loadingUI.present();
  }

  public  async stopSpinner() {
    await this.loading.dismiss();
  }
}
