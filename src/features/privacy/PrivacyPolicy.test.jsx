import staticHtml from '../../../public/privacy-policy/index.html?raw';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PrivacyPolicy from './PrivacyPolicy';

const renderPrivacyPolicy = () =>
  render(
    <MemoryRouter>
      <PrivacyPolicy />
    </MemoryRouter>,
  );

test('includes Google Play privacy policy essentials for apps and services', () => {
  renderPrivacyPolicy();

  expect(screen.getByRole('heading', { name: /privacy policy/i })).toBeInTheDocument();
  expect(screen.getAllByText(/Adateo Rafał Ciesielski/i)).toHaveLength(2);
  expect(screen.getByText(/use the contact form in section 9/i)).toBeInTheDocument();
  expect(screen.getByText(/apps and related services/i)).toBeInTheDocument();
  expect(screen.queryByText(/Expo|React Native/i)).not.toBeInTheDocument();
  expect(screen.getByText(/We do not sell user data/i)).toBeInTheDocument();
  expect(screen.getByText(/Retention and deletion/i)).toBeInTheDocument();
  expect(screen.getByText(/Children and students/i)).toBeInTheDocument();
});

test('keeps the contact call to action outside the paragraph copy', () => {
  const { container } = renderPrivacyPolicy();

  const contactLink = screen.getByRole('link', { name: /open contact form/i });

  expect(contactLink).toHaveAttribute('href', '/contact');
  expect(container.querySelector('p .privacy-contact-link')).not.toBeInTheDocument();
});

test('discloses Car Explorer ads, consent and purchase processing', () => {
  renderPrivacyPolicy();

  expect(screen.queryByText(/do not currently show advertising/i)).not.toBeInTheDocument();
  expect(screen.getByText(/Google AdMob/i)).toBeInTheDocument();
  expect(screen.getByText(/RevenueCat processes/i)).toBeInTheDocument();
  expect(screen.getByText(/Privacy options/i)).toBeInTheDocument();
  expect(screen.getByText(/aged 13 and older/i)).toBeInTheDocument();
});

test('discloses the Slide Builder facts', () => {
  renderPrivacyPolicy();

  expect(screen.getByRole('heading', { name: 'Slide Builder' })).toBeInTheDocument();
  expect(screen.getByText(/Suitable for ages 6 and up/i)).toBeInTheDocument();
  expect(screen.getByText(/Google may also save them/i)).toBeInTheDocument();
  expect(screen.getByText(/sends us no player data/i)).toBeInTheDocument();
  expect(screen.getByText(/sells optional key packs/i)).toBeInTheDocument();
  expect(
    screen.getByText(/year of birth, which is checked on the device and is not stored or sent/i),
  ).toBeInTheDocument();
  expect(screen.getByText(/Payments, prices and refunds are handled by Google Play/i)).toBeInTheDocument();
  expect(screen.getByText(/things unlocked with a key are stored on the device/i)).toBeInTheDocument();
  expect(screen.getByText(/its key comes back/i)).toBeInTheDocument();
  expect(
    screen.getByText(/may send Google diagnostic data about how it works. We do not receive it/i),
  ).toBeInTheDocument();
  expect(screen.getByText(/no accounts, ads, analytics of our own or tracking/i)).toBeInTheDocument();
  expect(screen.queryByText(/works under Google/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/nothing is for sale/i)).not.toBeInTheDocument();
  expect(screen.getByText(/used only to reply to the message/i)).toBeInTheDocument();
});

test('general statements do not contradict the Slide Builder section', () => {
  renderPrivacyPolicy();

  expect(screen.getByText(/Slide Builder sends us no diagnostics or usage events/i)).toBeInTheDocument();
  expect(screen.getByText(/keeps a copy in its email history/i)).toBeInTheDocument();
  expect(screen.queryByText(/necessary records/i)).not.toBeInTheDocument();
});

// The static page is what direct visits get; it must say the same as the React page.
test('static policy page has the same text as the React page', () => {
  const { container } = renderPrivacyPolicy();
  const normalize = (node) =>
    [...node.querySelectorAll('h1, h2, h3, p, li')]
      .filter((element) => !element.querySelector('.back-link'))
      .map((element) => element.textContent.replace(/\s+/g, ' ').trim());
  const staticPage = new DOMParser().parseFromString(staticHtml, 'text/html');

  expect(normalize(staticPage.querySelector('article'))).toEqual(normalize(container));
});
