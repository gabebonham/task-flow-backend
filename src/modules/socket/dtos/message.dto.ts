import { UUID } from 'crypto';

export class MessageDTO {
  sender: 'client' | 'worker';
  senderId: string;
  text: string;
  chatId: string;
  imageUrl: string;
  audioUrl: string;
  videoUrl: string;
  constructor(props: MessageDTO) {
    this.sender = props.sender;
    this.senderId = props.senderId;
    this.text = props.text;
    this.imageUrl = props.imageUrl;
    this.audioUrl = props.audioUrl;
    this.chatId = props.chatId;
    this.videoUrl = props.videoUrl;
  }
}
