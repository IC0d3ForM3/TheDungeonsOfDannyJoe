
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ImageMeta, ImageType } from '../../interface/image-meta';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.css']
})
export class FileUploadComponent {
  uploadForm: FormGroup;
  uploading = false;
  uploadResult: ImageMeta | null = null;
  fileToUpload: File | null = null;
  showDialog = false;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.uploadForm = this.fb.group({
      name: ['', Validators.required],
      type: ['image', Validators.required],
      file: [null, Validators.required]
    });
  }

  openDialog() {
    this.showDialog = true;
    this.uploadForm.reset({ type: 'image' });
    this.uploadResult = null;
    this.fileToUpload = null;
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.fileToUpload = event.target.files[0];
      this.uploadForm.patchValue({ file: this.fileToUpload });
    }
  }

  async submit() {
    if (!this.uploadForm.valid || !this.fileToUpload) return;
    this.uploading = true;
    const userguid = localStorage.getItem('userguid');
    if (!userguid) {
      alert('User not logged in');
      this.uploading = false;
      return;
    }
    // Step 1: Save metadata to DB, get id
    const meta: Partial<ImageMeta> = {
      userguid,
      imagestring: this.uploadForm.value.name,
      type: this.uploadForm.value.type as ImageType
    };
    try {
      const metaResult = await this.http.post<ImageMeta>('/api/image/add', meta).toPromise();
      if (!metaResult?.id) throw new Error('No id returned');
      // Step 2: Upload file with id as filename
      const formData = new FormData();
      formData.append(this.uploadForm.value.type, this.fileToUpload, `${metaResult.id}`);
      const uploadUrl = this.uploadForm.value.type === 'image' ? '/api/upload/image' : '/api/upload/sound';
      await this.http.post(uploadUrl, formData).toPromise();
      this.uploadResult = metaResult;
      this.showDialog = false;
    } catch (err) {
      alert('Upload failed: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      this.uploading = false;
    }
  }
}
