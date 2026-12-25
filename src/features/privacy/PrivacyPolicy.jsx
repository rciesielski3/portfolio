import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO, generateBreadcrumbSchema } from '../../hooks/useSEO';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  // Add SEO meta tags for privacy policy page
  useSEO({
    title: 'Privacy Policy | Rafal Ciesielski',
    description: 'Privacy policy for rciesielski.dev. Data handling, retention, and your privacy rights.',
    canonical: 'https://rciesielski.dev/privacy-policy/',
    schema: generateBreadcrumbSchema([
      { name: 'Home', url: 'https://rciesielski.dev/' },
      { name: 'Privacy Policy', url: 'https://rciesielski.dev/privacy-policy' },
    ]),
  });

  return (
    <div className="privacy-container">
      <h1>Privacy Policy</h1>
      <p>
        <strong>Last updated:</strong> 2026-12-25
      </p>
      <p>
        This Privacy Policy applies to apps and related services published by <strong>Adateo Rafał Ciesielski</strong>,
        including products distributed through Google Play or other app stores.
      </p>

      <h2>1. Developer and contact</h2>
      <p>
        For privacy questions, data deletion requests, or parent/guardian requests, use the contact form in section 9.
        You may also ask us to access or correct your personal data, and you may lodge a complaint with a data
        protection authority in your country.
      </p>

      <h2>2. Information we collect</h2>
      <p>
        The apps are designed to collect only data needed to provide and improve the educational experience. What is
        collected depends on the app:
      </p>
      <ul>
        <li>
          <strong>Support data:</strong> name, email address, and message content only when you contact us voluntarily.
        </li>
        <li>
          <strong>Diagnostics:</strong> device model, operating system version, app version, crash logs, and basic usage
          events used to fix bugs and improve app quality. Slide Builder sends us no diagnostics or usage events.
        </li>
        <li>
          <strong>Learning data:</strong> progress, answers, scores, settings, or preferences when an app needs them for
          its educational features. This data is stored locally unless a specific app clearly explains that cloud sync
          or account features are available.
        </li>
        <li>
          <strong>Google Play data:</strong> purchase, subscription, install, or review information may be processed by
          Google Play when you use Google Play features.
        </li>
        <li>
          <strong>Website analytics:</strong> on rciesielski.dev, Google Firebase Analytics records page views and may
          set analytics identifiers in your browser. The website also stores your chosen language in your browser's
          local storage.
        </li>
      </ul>
      <p>
        The apps do not request precise location, contacts, photos, microphone, camera, or similar sensitive permissions
        unless a specific feature clearly requires it and the permission prompt is shown by the device.
      </p>

      <h2>3. How we use information</h2>
      <p>Collected data is used only for these purposes, depending on the app:</p>
      <ul>
        <li>to provide educational features and remember app settings,</li>
        <li>to respond to support or privacy requests,</li>
        <li>to diagnose crashes, fix bugs, and improve reliability,</li>
        <li>to understand how the website is used (analytics),</li>
        <li>to comply with Google Play and legal obligations.</li>
      </ul>

      <h2>4. Sharing and third parties</h2>
      <p>
        We do not sell user data and do not use educational app data for behavioral advertising. Data may be processed
        by trusted service providers that help operate the apps and this website, such as Google Play services, app
        distribution and hosting providers, Google Firebase (Cloud Firestore and Firebase Analytics) for website
        analytics and visit counting, and EmailJS for contact form delivery. Data may also be shared if required by law
        or to protect users, the apps, or the developer.
      </p>
      <h3>Car Explorer: advertising and purchases</h3>
      <ul>
        <li>
          <strong>Ads:</strong> Car Explorer shows banner ads served by Google AdMob. To serve and measure ads, Google
          receives your device&apos;s advertising ID, IP address, and device and diagnostic data. Ads are limited to
          content rated for general audiences (G).
        </li>
        <li>
          <strong>Consent:</strong> in the EEA and UK, Car Explorer asks for your consent with Google&apos;s consent
          message (IAB TCF) before ads are requested. You can change or withdraw it in the app under Settings &rarr;
          Privacy options, which is shown where consent is required.
        </li>
        <li>
          <strong>Remove ads purchase:</strong> the purchase is made through Google Play Billing. RevenueCat processes,
          on our behalf, an anonymous app user ID and purchase information to verify and restore your purchase. We do
          not receive or store your payment card details.
        </li>
      </ul>
      <h3>Slide Builder</h3>
      <ul>
        <li>
          <strong>Publisher:</strong> Adateo Rafał Ciesielski. Suitable for ages 6 and up.
        </li>
        <li>
          <strong>Data on the device:</strong> progress, scores, settings, owned packs and things unlocked with a key
          are stored on the device. We cannot access them. If Android backup is on, Google may also save them to the
          user&apos;s Google account.
        </li>
        <li>
          <strong>No tracking:</strong> no accounts, ads, analytics of our own or tracking. The game sends us no player
          data.
        </li>
        <li>
          <strong>Purchases:</strong> the For Grown-Ups area sells optional key packs that unlock things in Look.
          Entering it requires a year of birth, which is checked on the device and is not stored or sent. Payments,
          prices and refunds are handled by Google Play, and we do not see payment details. The game asks Google Play
          which packs are owned. The Google Play Billing library may send Google diagnostic data about how it works. We
          do not receive it.
        </li>
        <li>
          <strong>Reset and removal:</strong> &quot;Reset progress&quot; clears stars, bests and earned rewards. The
          language, purchases and things unlocked with a key stay. If such a thing was also earned by a level, it
          disappears and its key comes back. Uninstalling removes all data from the device.
        </li>
        <li>
          <strong>Links in the For Grown-Ups area:</strong> they open our website in the browser. Contact form data is
          used only to reply to the message. The website has its own analytics, described under Website analytics in
          section 2.
        </li>
      </ul>

      <h2>5. Security</h2>
      <p>
        We use reasonable technical and organizational safeguards for personal and sensitive user data. Access is
        limited to what is needed to operate, support, and improve the apps. No method of storage or transmission is
        perfectly secure, but we avoid collecting unnecessary data.
      </p>

      <h2>6. Retention and deletion</h2>
      <p>
        Support messages, including those sent through the contact form, are used only to reply and are retained only as
        long as needed to answer the request. Messages sent through the contact form are stored in the developer's email
        account until they are deleted. EmailJS, which delivers them, also keeps a copy in its email history for a
        limited period. Where an app or the website collects diagnostics or analytics, they are retained according to
        the settings of the service provider (Google Firebase). Locally stored learning data and the language preference
        saved in your browser can be removed by clearing app or browser data, or by uninstalling the app. You may
        request deletion of personal data by using the contact form in section 9.
      </p>

      <h2>7. Children and students</h2>
      <p>
        The apps may be used for education by children or students. We do not knowingly collect more personal data from
        children than is needed for an educational feature, support, safety, or legal compliance. We do not sell
        children&apos;s data or serve behavioral advertising based on children&apos;s activity. Parents or guardians can
        contact us to ask about data access, correction, or deletion.
      </p>
      <p>Car Explorer is intended for users aged 13 and older.</p>

      <h2>8. Changes</h2>
      <p>
        We may update this Privacy Policy when app features, providers, or legal requirements change. The latest version
        will remain available at this public URL.
      </p>

      <h2>9. Contact</h2>
      <p>If you have any privacy questions or requests, contact us using the form.</p>
      <Link to="/contact" className="privacy-contact-link">
        Open contact form
      </Link>
    </div>
  );
};

export default PrivacyPolicy;
