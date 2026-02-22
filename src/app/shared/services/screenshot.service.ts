import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScreenshotService extends ApiService {
  private mediaStream: MediaStream | null = null;
  private captureIntervalId: any = null;

  async startCaptureSession(timeEntryId: number) {
    try {
      this.mediaStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      this.scheduleNextCapture(timeEntryId);
    } catch (err) {
      console.error('Error starting screen capture', err);
    }
  }

  stopCaptureSession() {
    if (this.captureIntervalId) {
      clearTimeout(this.captureIntervalId);
      this.captureIntervalId = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }
  }

  private scheduleNextCapture(timeEntryId: number) {
    // Random interval between 5 and 10 minutes (300000 - 600000 ms)
    const min = 5 * 60 * 1000;
    const max = 10 * 60 * 1000;
    const delay = Math.random() * (max - min) + min;

    this.captureIntervalId = setTimeout(() => {
      this.captureAndUpload(timeEntryId);
      this.scheduleNextCapture(timeEntryId);
    }, delay);
  }

  private captureAndUpload(timeEntryId: number) {
    if (!this.mediaStream) return;

    const video = document.createElement('video');
    video.srcObject = this.mediaStream;

    video.onloadedmetadata = () => {
      video.play();

      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (blob) {
            this.uploadScreenshot(timeEntryId, blob).subscribe();
          }
        }, 'image/jpeg', 0.8);
      }
    };
  }

  private uploadScreenshot(timeEntryId: number, blob: Blob): Observable<any> {
    const formData = new FormData();
    formData.append('timeEntryId', timeEntryId.toString());
    formData.append('image', blob, `screenshot-${Date.now()}.jpg`);
    return this.http.post(`${this.baseUrl}/screenshots/upload`, formData);
  }
}
