import Purchases, { PurchasesPackage, CustomerInfo } from 'react-native-purchases';
import { REVENUECAT_CONFIG, ENTITLEMENTS, PRODUCT_IDS } from './config';

class PurchaseService {
  private initialized = false;

  async initialize(userId?: string) {
    if (this.initialized) return;

    try {
      Purchases.configure({
        apiKey: REVENUECAT_CONFIG.apiKey,
        appUserID: userId,
      });
      this.initialized = true;
    } catch (error) {
      console.error('RevenueCat initialization error:', error);
    }
  }

  async getOfferings() {
    try {
      const offerings = await Purchases.getOfferings();
      return offerings.current?.availablePackages || [];
    } catch (error) {
      console.error('Error fetching offerings:', error);
      return [];
    }
  }

  async purchasePackage(pkg: PurchasesPackage): Promise<boolean> {
    try {
      const { customerInfo } = await Purchases.purchasePackage(pkg);
      return this.hasProEntitlement(customerInfo);
    } catch (error: any) {
      if (error.userCancelled) {
        return false;
      }
      console.error('Purchase error:', error);
      throw error;
    }
  }

  async purchaseProduct(productId: string): Promise<boolean> {
    try {
      const { customerInfo } = await Purchases.purchaseStoreProduct({
        identifier: productId,
      } as any);
      return this.hasProEntitlement(customerInfo);
    } catch (error: any) {
      if (error.userCancelled) {
        return false;
      }
      console.error('Purchase error:', error);
      throw error;
    }
  }

  async restorePurchases(): Promise<boolean> {
    try {
      const customerInfo = await Purchases.restorePurchases();
      return this.hasProEntitlement(customerInfo);
    } catch (error) {
      console.error('Restore error:', error);
      throw error;
    }
  }

  async checkSubscriptionStatus(): Promise<boolean> {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      return this.hasProEntitlement(customerInfo);
    } catch (error) {
      console.error('Status check error:', error);
      return false;
    }
  }

  async getCustomerInfo(): Promise<CustomerInfo | null> {
    try {
      return await Purchases.getCustomerInfo();
    } catch {
      return null;
    }
  }

  async setUserId(userId: string) {
    try {
      await Purchases.logIn(userId);
    } catch (error) {
      console.error('Set user ID error:', error);
    }
  }

  async logout() {
    try {
      await Purchases.logOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  private hasProEntitlement(customerInfo: CustomerInfo): boolean {
    return customerInfo.entitlements.active[ENTITLEMENTS.PRO] !== undefined;
  }
}

export const purchaseService = new PurchaseService();
