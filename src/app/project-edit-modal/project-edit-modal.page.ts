import { ProjectEditModalPageModule } from './project-edit-modal.module';
import { Component, OnInit, Input } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RedditService } from 'src/providers/reddit-service';

@Component({
  selector: 'app-project-edit-modal',
  templateUrl: './project-edit-modal.page.html',
  styleUrls: ['./project-edit-modal.page.scss'],
    standalone: true,
     imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ProjectEditModal implements OnInit {
  @Input() project: any;

  editedProject: any = {
    name: '',
    subtitle: '',
    title: '',
    domain: '',
    budget: '',
    cible: '',
    location: '',
    image1: null
  };

  imagePreview: any;
  newImageFile: File | null = null;
  format: any;
  base64: any;
  urlimage: any="";
  imagePreviewUrl: string="";
  id_projet: any;
  constructor(
    private modalController: ModalController,
    public loadingController:LoadingController,
    public redditService:RedditService,
    private http: HttpClient
  ) {}

  ngOnInit() {

    this.urlimage = this.redditService.getUrlImage();
    // Copier les données du projet pour l'édition
    if (this.project) {
      this.editedProject = { ...this.project };

      if (this.project.image1) {
        this.imagePreview = this.project.image1;
        this.id_projet = this.project.id;
      }
    }
  }

async selectImage() {
  try {
    const capturedPhoto = await Camera.getPhoto({
      quality: 2,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Photos
    });

  this.format=capturedPhoto.format;
   this.base64=capturedPhoto.base64String;
   var data ={
   format: this.format,
   base64: this.base64
   };
 console.log(data);
const loader = await this.loadingController.create({
  cssClass: 'ion-loading',
  spinner: 'circular',
  message: "Enregistrement de l'image"});
loader.present();


this.http.post('http://api2.alpes-solutech.fr/api/uploadGalleryImage', data)
  .subscribe(async (res: any) => {
  console.log(res);
  const imagePreviewUrl= '/images/' + res;
 // this.imagePreview = await this.convertDataUrlToSvg(imagePreviewUrl);
  this.imagePreview = imagePreviewUrl;
  console.log( this.imagePreview);
  this.editedProject.image1 =this.imagePreview;
await loader.dismiss();
  });
  } catch (error) {
    console.error('Erreur lors de la sélection de l\'image:', error);
  }
}



async uploadImage() {
   const capturedPhoto = await Camera.getPhoto({
      resultType: CameraResultType.Base64, // file-based data; provides best performance
      quality: 2, // highest quality (0 to 100)
      source: CameraSource.Photos
      //CameraSource:PHOTOS
    });
     this.format=capturedPhoto.format;
     this.base64=capturedPhoto.base64String;
     var data ={
     format: this.format,
     base64: this.base64
     };
   console.log(data);
   const loader = await this.loadingController.create({
    cssClass: 'ion-loading',
    spinner: 'circular',
    message: "Enregistrement de l'image"});
    loader.present();

  this.http.post(this.urlimage +'/api/uploadgalleryimage', data)
    .subscribe(async (res: any) => {
      console.log(res);
          const imagePreviewUrl= this.urlimage + '/images/' + res;
          this.imagePreview = await this.convertDataUrlToSvg(imagePreviewUrl);
          console.log( this.imagePreview);
          await loader.dismiss();
    });


}

async convertDataUrlToSvg(dataUrl: string): Promise<File> {
  const svgContent = `
<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">
  <image href="${dataUrl}" width="100%" height="100%" />
</svg>
`;
  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  return new File([blob], 'project-image.svg', { type: 'image/svg+xml' });
}


async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      if (image.dataUrl) {
        this.imagePreview = image.dataUrl;
        this.newImageFile = await this.dataUrlToFile(image.dataUrl, 'project-image.jpg');
      }
    } catch (error) {
      console.error('Erreur lors de la prise de photo:', error);
    }
  }



  removeImage() {
    this.imagePreview = null;
    this.newImageFile = null;
    this.editedProject.image1 = null;
  }

  async dataUrlToFile(dataUrl: string, filename: string): Promise<File> {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return new File([blob], filename, { type: 'image/jpeg' });
  }

  dismiss() {
    this.modalController.dismiss();
  }

  save() {
    const result = {
      ...this.editedProject,
      newImageFile: this.imagePreview
    };
    this.modalController.dismiss(result, 'save');
  }


}
