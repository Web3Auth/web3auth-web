import { Analytics as AnalyticsNode, type UserTraits } from "@segment/analytics-node";
import { log } from "@web3auth/no-modal";

// Replaced at build time with the package version and by the test configuration.
declare const __WEB3AUTH_SDK_VERSION__: string;

const SEGMENT_WRITE_KEY = "f6LbNqCeVRf512ggdME4b6CyflhF1tsX";

export const SDK_TYPE = "node";

export const SDK_VERSION = __WEB3AUTH_SDK_VERSION__;

export class SegmentAnalytics {
  private segment?: AnalyticsNode;

  private globalProperties: Record<string, unknown> = {};

  private userId?: string;

  constructor(private readonly disabled = false) {}

  public init(): void {
    if (this.isSkipped()) {
      return;
    }
    if (this.segment) {
      return;
    }

    this.segment = new AnalyticsNode({ writeKey: SEGMENT_WRITE_KEY });
  }

  public setGlobalProperties(properties: Record<string, unknown>) {
    this.globalProperties = { ...this.globalProperties, ...properties };
  }

  public async identify(userId: string, traits?: UserTraits) {
    if (this.isSkipped()) return;
    try {
      this.userId = userId;
      return this.getSegment().identify({ userId, traits });
    } catch (error) {
      log.error(`Failed to identify user ${userId} in analytics`, error);
    }
  }

  public async track(event: string, properties?: Record<string, unknown>) {
    if (this.isSkipped()) return;
    try {
      return this.getSegment().track({ userId: this.userId!, event, properties: { ...properties, ...this.globalProperties } });
    } catch (error) {
      log.error(`Failed to track event ${event}`, error);
    }
  }

  private getSegment() {
    if (!this.segment) {
      log.error("Analytics not initialized. Call Analytics.init() first.");
      throw new Error("Analytics not initialized. Call Analytics.init() first.");
    }
    return this.segment;
  }

  private isSkipped() {
    // Skip analytics when the user turns them off or outside production environments.
    return this.disabled || process.env.NODE_ENV !== "production";
  }
}
