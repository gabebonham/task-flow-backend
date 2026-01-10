import { UUID } from 'crypto';

export class Message {
  id: UUID;
  sender: 'client' | 'worker';
  senderId: UUID;
  text: string;
  imageUrl: string;
  audioUrl: string;
  videoUrl: string;
  read: boolean;
  createdAt: Date;
  updatedAt: Date;
  constructor(props: Message) {
    this.id = props.id;
    this.sender = props.sender;
    this.senderId = props.senderId;
    this.text = props.text;
    this.imageUrl = props.imageUrl;
    this.audioUrl = props.audioUrl;
    this.videoUrl = props.videoUrl;
    this.read = props.read;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }
}
