import { Flow1Assets } from "../assets/Assets";

export interface CaseImage {
    src: string;
    caption?: string;
}

// Order: cause -> trigger -> send confirmation -> result.
// NOTE: gmail_inbox.png still shows the old "Weekly Specials" body. Re-export it
// after fixing the email in Klaviyo and sending a fresh test order.
export const postPurchaseImages: CaseImage[] = [
    {
        src: Flow1Assets.FlowCanvas,
        caption: "Flow logic: Shopify 'Placed Order' triggers a Klaviyo email automatically.",
    },
    {
        src: Flow1Assets.TriggerProof,
        caption: "A real Shopify order — the event that triggers the flow.",
    },
    {
        src: Flow1Assets.RecipientActivity,
        caption: "Klaviyo confirms the email was sent to the matching customer.",
    },
    {
        src: Flow1Assets.GmailInbox,
        caption: "The confirmation email, received and personalized, landing in the inbox.",
    },
];
