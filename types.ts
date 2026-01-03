
export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
