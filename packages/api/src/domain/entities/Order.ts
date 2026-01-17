export enum OrderStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}

export interface OrderProps {
  id: string;
  orderNumber: string;
  userId: string;
  photoId: string;
  amount: number;
  status: OrderStatus;
  paymentId?: string;
  paymentProvider?: string;
  deliveredAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export class Order {
  private constructor(private readonly props: OrderProps) {}

  static create(props: Omit<OrderProps, 'id' | 'orderNumber' | 'status' | 'createdAt' | 'updatedAt'>): Order {
    if (props.amount <= 0) throw new Error('Order amount must be greater than 0');

    return new Order({
      ...props,
      id: crypto.randomUUID(),
      orderNumber: Order.generateOrderNumber(),
      status: OrderStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  static reconstitute(props: OrderProps): Order {
    return new Order(props);
  }

  private static generateOrderNumber(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ORD-${timestamp}-${random}`;
  }

  get id(): string { return this.props.id; }
  get orderNumber(): string { return this.props.orderNumber; }
  get userId(): string { return this.props.userId; }
  get photoId(): string { return this.props.photoId; }
  get amount(): number { return this.props.amount; }
  get status(): OrderStatus { return this.props.status; }

  isPending(): boolean { return this.props.status === OrderStatus.PENDING; }
  isPaid(): boolean { return this.props.status === OrderStatus.PAID; }
  isCompleted(): boolean { return this.props.status === OrderStatus.COMPLETED; }

  markAsPaid(paymentId: string, paymentProvider: string): void {
    if (!this.isPending()) throw new Error('Only pending orders can be marked as paid');
    this.props.status = OrderStatus.PAID;
    this.props.paymentId = paymentId;
    this.props.paymentProvider = paymentProvider;
    this.props.updatedAt = new Date();
  }

  complete(): void {
    if (!this.isPaid()) throw new Error('Only paid orders can be completed');
    this.props.status = OrderStatus.COMPLETED;
    this.props.deliveredAt = new Date();
    this.props.updatedAt = new Date();
  }

  cancel(): void {
    if (this.isCompleted()) throw new Error('Completed orders cannot be cancelled');
    this.props.status = OrderStatus.CANCELLED;
    this.props.updatedAt = new Date();
  }

  refund(): void {
    if (!this.isPaid() && !this.isCompleted()) {
      throw new Error('Only paid or completed orders can be refunded');
    }
    this.props.status = OrderStatus.REFUNDED;
    this.props.updatedAt = new Date();
  }

  toJSON(): OrderProps {
    return { ...this.props };
  }
}
