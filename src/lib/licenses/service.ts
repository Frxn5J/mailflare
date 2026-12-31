import type { LicenseEntitlements, LicenseStatus } from "./types";

/**
 * There is no licensing: every feature is available. These two readers stay because
 * released plugins import them through the plugin SDK.
 */
export async function getLicenseStatus(_env: CloudflareEnv): Promise<LicenseStatus> {
	return {
		plan: "business",
		state: "active",
		features: [],
		seatLimit: null,
		instanceId: "",
		instanceUrl: null,
		active: true,
		activatedAt: null,
		validatedAt: null,
	};
}

export async function getLicenseEntitlements(_env: CloudflareEnv): Promise<LicenseEntitlements> {
	return {
		plan: "business",
		canCustomizeBranding: true,
		canManageAccounts: true,
		canShareMailboxes: true,
		accountSeatLimit: null,
		canForwardEmail: true,
	};
}
