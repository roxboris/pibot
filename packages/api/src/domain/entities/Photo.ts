export interface PhotoProps {
  id: string;
  title: string;
  description?: string;
  price: number;
  previewUrl: string;
  fullUrl: string;
  fileSize: bigint;
  width: number;
  height: number;
  categoryId: string;
  isLte: boolean;
  lteEndDate?: Date;
  isActive: boolean;
  viewCount: number;
  purchaseCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export class Photo {
  private constructor(private readonly props: PhotoProps) {}

  static create(props: Omit<PhotoProps, 'id' | 'viewCount' | 'purchaseCount' | 'createdAt' | 'updatedAt'>): Photo {
    if (props.price <= 0) throw new Error('Price must be greater than 0');
    if (props.isLte && !props.lteEndDate) throw new Error('LTE photos must have an end date');

    return new Photo({
      ...props,
      id: crypto.randomUUID(),
      viewCount: 0,
      purchaseCount: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  static reconstitute(props: PhotoProps): Photo {
    return new Photo(props);
  }

  get id(): string { return this.props.id; }
  get title(): string { return this.props.title; }
  get price(): number { return this.props.price; }
  get previewUrl(): string { return this.props.previewUrl; }
  get fullUrl(): string { return this.props.fullUrl; }
  get isActive(): boolean { return this.props.isActive; }
  get categoryId(): string { return this.props.categoryId; }

  isLteActive(): boolean {
    if (!this.props.isLte) return false;
    if (!this.props.lteEndDate) return false;
    return new Date() < this.props.lteEndDate;
  }

  isAvailableForPurchase(): boolean {
    return this.props.isActive && (!this.props.isLte || this.isLteActive());
  }

  incrementViewCount(): void {
    this.props.viewCount++;
    this.props.updatedAt = new Date();
  }

  incrementPurchaseCount(): void {
    this.props.purchaseCount++;
    this.props.updatedAt = new Date();
  }

  updatePrice(newPrice: number): void {
    if (newPrice <= 0) throw new Error('Price must be greater than 0');
    this.props.price = newPrice;
    this.props.updatedAt = new Date();
  }

  activate(): void {
    this.props.isActive = true;
    this.props.updatedAt = new Date();
  }

  deactivate(): void {
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  setLte(endDate: Date): void {
    if (endDate <= new Date()) throw new Error('LTE end date must be in the future');
    this.props.isLte = true;
    this.props.lteEndDate = endDate;
    this.props.updatedAt = new Date();
  }

  removeLte(): void {
    this.props.isLte = false;
    this.props.lteEndDate = undefined;
    this.props.updatedAt = new Date();
  }

  toJSON(): PhotoProps {
    return { ...this.props };
  }
}
