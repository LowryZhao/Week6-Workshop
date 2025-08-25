import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private socket: Socket;

  constructor() {
    this.socket = io('http://localhost:3000', {
      withCredentials: true
    });
    console.log('Socket initialized, connected:', this.socket.connected); 
  }

  sendMessage(message: string): void {
    if (this.socket.connected) {
      this.socket.emit('message', message);
    } else {
      console.error('Socket not connected');
    }
  }

  getMessages(): Observable<string> {
    return new Observable((observer) => {
      this.socket.on('message', (msg: string) => {
        observer.next(msg);
      });
      return () => this.socket.off('message');
    });
  }
}