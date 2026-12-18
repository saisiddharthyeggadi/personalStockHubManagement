import { Injectable, signal } from '@angular/core';

export type ToastKind = 'success' | 'error' | 'warning';

export interface ToastMessage {
  id: number;
  kind: ToastKind;
  text: string;
  messageId?: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly toastMessages = signal<ToastMessage[]>([]);
  private nextId = 0;
  readonly messages = this.toastMessages.asReadonly();

  show(kind: ToastKind, text: string, messageId?: string): void {
    const id = this.nextId++;
    this.toastMessages.update((messages) => [...messages, { id, kind, text, messageId }]);
    setTimeout(() => this.dismiss(id), 4000);
  }

  dismiss(id: number): void {
    this.toastMessages.update((messages) => messages.filter((message) => message.id !== id));
  }
}
