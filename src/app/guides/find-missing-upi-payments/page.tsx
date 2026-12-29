import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/GuidePage";
import { guide } from "@/lib/guides";

const g = guide("find-missing-upi-payments");
export const metadata = guideMetadata(g);

export default function Page() {
  return (
    <GuidePage
      guide={g}
      lead={
        <p>
          If your expense total always comes out lower than your bank balance suggests, the gap is usually small UPI
          payments that never produced a bank SMS. Here&apos;s why it happens and how to find them.
        </p>
      }
    >
      <h2>What changes from 1 January 2027</h2>
      <p>
        Under new RBI rules, banks must text you only about electronic payments above ₹500. For ₹500 or less, each bank
        decides. Email alerts continue if your bank has your email address.
      </p>
      <ul>
        <li>
          <strong>HDFC Bank</strong> stops SMS for UPI payments of ₹500 or less from 1 January.
        </li>
        <li>
          <strong>ICICI Bank</strong> stops SMS for all electronic payments of ₹500 or less from 7 January.
        </li>
      </ul>
      <p>
        Other banks may do the same, so check with yours. More in{" "}
        <a href="https://www.businesstoday.in/personal-finance/banking/story/hdfc-bank-icici-bank-canara-bank-sms-alert-rules-to-change-from-january-2027-what-customers-need-to-know-572821-2026-12-14">
          Business Today&apos;s report
        </a>
        .
      </p>

      <h2>How Savvo handles payments with no SMS</h2>
      <p>Savvo doesn&apos;t rely on bank SMS alone. You choose whether to allow the first two:</p>
      <ul>
        <li>
          <strong>Alerts from payment and bank apps.</strong> If the app shows a notification for the payment, Savvo
          logs it. When the bank texts you too, it&apos;s counted once.
        </li>
        <li>
          <strong>&ldquo;Did you pay with Google Pay?&rdquo;</strong> Google Pay and PhonePe usually show no alert for
          money you send. Savvo can see that the app was open, never what was on its screen, and asks you for the
          amount.
        </li>
        <li>
          <strong>The balance check.</strong> When your next bank SMS shows less money than your logged payments
          explain, Savvo shows you the gap and you say what it was.
        </li>
        <li>
          <strong>Adding it yourself.</strong> Type &ldquo;40 chai&rdquo;, use the home screen widget, or let the
          evening reminder ask you once a day.
        </li>
      </ul>
      <p>
        Without the SMS, no app can catch every small payment by itself. Where Savvo can&apos;t see one, it asks you and
        doesn&apos;t guess.
      </p>

      <h2>Other reasons a payment has no bank SMS</h2>
      <ul>
        <li>
          <strong>Earlier limits.</strong> Some banks had already stopped texting about small payments. HDFC Bank, for
          example, ended SMS for UPI payments up to ₹100 in June 2024 and kept the email alerts.
        </li>
        <li>
          <strong>UPI Lite.</strong> Payments from a UPI Lite balance come out of a small on-device wallet, not straight
          from your account, so your bank only texts you when the wallet is topped up, not for each payment.
        </li>
        <li>
          <strong>Delayed or dropped messages.</strong> SMS delivery isn&apos;t guaranteed. A message can arrive hours
          late, or not at all when your phone is out of network.
        </li>
      </ul>
      <p>
        A ₹20 chai or a ₹40 auto ride is easy to forget. Thirty of them a month is ₹1,000 that no SMS ever told you
        about.
      </p>

      <h2>Spot the gap from your balance</h2>
      <p>Most bank SMS include your available balance. Take two messages from the same account, one after the other:</p>
      <ol>
        <li>Note the balance in the earlier message, say ₹12,500.</li>
        <li>Subtract every payment you logged between the two messages, say ₹2,000.</li>
        <li>
          Compare with the balance in the later message. If it says ₹10,460, ₹40 went somewhere you didn&apos;t log.
        </li>
      </ol>
      <p>
        That ₹40 is almost always a small UPI payment. Check your UPI app&apos;s history around that time to see who it
        went to.
      </p>

      <h2>Check your UPI app&apos;s history</h2>
      <p>
        Every UPI app keeps a list of what you paid, even when the bank stays quiet. A quick look at the end of the day
        is enough to catch up. Some payment and bank apps also show a notification like &ldquo;Paid ₹40 to Ravi
        Auto&rdquo;, but many show nothing for money you send, so don&apos;t count on it.
      </p>

      <h2>Let a tracker do it for you</h2>
      <p>
        An expense tracker that reads payment-app notifications as well as bank SMS catches more of these payments as
        they happen. Some also run the balance check above for you, so a missed payment shows up as &ldquo;A ₹40 payment
        we missed?&rdquo; and you can add it in one tap. The app should ask; it shouldn&apos;t add payments you never
        made.
      </p>
      <p>
        For the bigger picture, see{" "}
        <Link href="/guides/track-upi-expenses-automatically">how to track UPI expenses automatically</Link>.
      </p>
    </GuidePage>
  );
}
