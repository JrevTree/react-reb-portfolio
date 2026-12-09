import { Flow1Assets, Flow2Assets } from "../assets/Assets";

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

// Order: logic -> conditional split -> personalized subject -> finished email -> real trigger.
export const abandonedCartImages: CaseImage[] = [
    {
        src: Flow2Assets.FlowCanvas,
        caption: "Flow logic: delay, then a conditional check before the recovery email.",
    },
    {
        src: Flow2Assets.SplitNode,
        caption: "Conditional split — skips anyone who already completed their purchase.",
    },
    {
        src: Flow2Assets.EmailContent,
        caption: "Subject line personalized with the customer's first name.",
    },
    {
        src: Flow2Assets.EmailContent2,
        caption: "Finished email — greets the customer by name and sends them back to their cart.",
    },
    {
        src: Flow2Assets.TriggerProof,
        caption: "A real abandoned checkout — the event that triggers the flow.",
    },
];
