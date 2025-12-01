export interface Coupon {
  id: string;
  code: string;
  name: string;
  description: string;
  discountType: 'percentage' | 'fixed-amount';
  discountValue: number; // percentage (0-100) or fixed amount
  startDate: Date;
  endDate: Date;
  status: 'active' | 'inactive' | 'expired' | 'draft';
  usageLimit?: number; // 使用回数制限
  usedCount: number; // 使用済み回数
  minPurchaseAmount?: number; // 最低購入金額
  createdAt: Date;
  updatedAt: Date;
}

export interface CouponUsage {
  id: string;
  couponId: string;
  userId?: string;
  orderAmount: number;
  discountAmount: number;
  usedAt: Date;
}

