export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  OPERATOR = 'OPERATOR',
  ADMIN = 'ADMIN'
}

export interface UserProps {
  id: string;
  telegramId: bigint;
  username?: string;
  firstName?: string;
  lastName?: string;
  role: UserRole;
  isBlocked: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  private constructor(private readonly props: UserProps) {}

  static create(props: Omit<UserProps, 'id' | 'createdAt' | 'updatedAt'>): User {
    return new User({
      ...props,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  static reconstitute(props: UserProps): User {
    return new User(props);
  }

  get id(): string { return this.props.id; }
  get telegramId(): bigint { return this.props.telegramId; }
  get username(): string | undefined { return this.props.username; }
  get role(): UserRole { return this.props.role; }
  get isBlocked(): boolean { return this.props.isBlocked; }
  get fullName(): string {
    return [this.props.firstName, this.props.lastName].filter(Boolean).join(' ') || 'User';
  }

  isCustomer(): boolean { return this.props.role === UserRole.CUSTOMER; }
  isOperator(): boolean { return this.props.role === UserRole.OPERATOR; }
  isAdmin(): boolean { return this.props.role === UserRole.ADMIN; }

  hasPermission(requiredRole: UserRole): boolean {
    const roleHierarchy = {
      [UserRole.CUSTOMER]: 0,
      [UserRole.OPERATOR]: 1,
      [UserRole.ADMIN]: 2
    };
    return roleHierarchy[this.props.role] >= roleHierarchy[requiredRole];
  }

  block(): void {
    this.props.isBlocked = true;
    this.props.updatedAt = new Date();
  }

  unblock(): void {
    this.props.isBlocked = false;
    this.props.updatedAt = new Date();
  }

  promoteToOperator(): void {
    if (this.props.role === UserRole.CUSTOMER) {
      this.props.role = UserRole.OPERATOR;
      this.props.updatedAt = new Date();
    }
  }

  promoteToAdmin(): void {
    this.props.role = UserRole.ADMIN;
    this.props.updatedAt = new Date();
  }

  toJSON(): UserProps {
    return { ...this.props };
  }
}
