import React, { Component } from 'react';
import { FormattedMessage } from 'react-intl';
import { isEmail } from 'validator';

import { Box } from '../components/Grid';
import { getI18nLink } from '../components/I18nFormatters';
import Image from '../components/Image';
import MessageBox from '../components/MessageBox';
import OpenEmailProviderButton from '../components/OpenEmailProviderButton';
import Page from '../components/Page';
import { P } from '../components/Text';

class SignInLinkSent extends Component {
  static async getInitialProps({ res, query = {}, router }) {
    if (query.email) {
      // India Collective: in demo/dev environments email is caught by Mailpit
      // instead of being delivered. When MAILPIT_URL is set, show a hint so
      // testers know where to find their magic link. Unset in real-email setups.
      return { email: query.email, mailpitUrl: process.env.MAILPIT_URL || null };
    }

    if (res) {
      res.statusCode = 302;
      res.setHeader('Location', '/signin');
      res.end();
    } else {
      router.push('/signin');
    }
    return {};
  }

  render() {
    const { email, mailpitUrl } = this.props;
    const isValidEmail = email && isEmail(email);
    return (
      <Page title="Login Link Sent" noRobots showFooter={false}>
        <div className="flex flex-col items-center px-4 pt-8 pb-32 text-center sm:pt-16">
          <Image src="/static/images/sign-in-illustration.png" width={624} height={372} />
          <P fontSize="32px" lineHeight="40px" fontWeight={700} color="black.900">
            <FormattedMessage id="SignIn.LinkSent" defaultMessage="Your magic link is on its way!" />
          </P>
          {isValidEmail && (
            <P fontSize="20px" lineHeight="28px" color="black.800" fontWeight={500} mt={4}>
              <FormattedMessage
                defaultMessage="We've sent it to {email}"
                id="Yh1nOL"
                values={{ email: <strong>{email}</strong> }}
              />
            </P>
          )}
          <OpenEmailProviderButton email={email}>{button => <Box mt={3}>{button}</Box>}</OpenEmailProviderButton>
          {mailpitUrl && (
            <Box mt={4} maxWidth={520}>
              <MessageBox type="info" withIcon>
                <FormattedMessage
                  defaultMessage="Demo environment: emails aren't delivered to real inboxes. Open the <Link>demo mailbox</Link> to find your sign-in link for {email}."
                  id="SignIn.MailpitHint"
                  values={{
                    email: <strong>{email}</strong>,
                    Link: getI18nLink({ href: mailpitUrl, openInNewTab: true }),
                  }}
                />
              </MessageBox>
            </Box>
          )}
          <P color="black.800" fontSize="16px" fontWeight={500} lineHeight="24px" my={4}>
            <FormattedMessage
              id="SignIn.SuccessDetails"
              defaultMessage="You’ll be redirected from the link in the email, you can safely close this tab."
            />
            <br />
            <FormattedMessage
              id="signinLinkSent."
              defaultMessage="<Link>Learn more</Link> about our login system."
              values={{
                Link: getI18nLink({
                  href: 'https://documentation.opencollective.com/advanced/security-for-accounts/logging-into-your-account',
                  openInNewTab: true,
                }),
              }}
            />
          </P>
        </div>
      </Page>
    );
  }
}

// next.js export
// ts-unused-exports:disable-next-line
export default SignInLinkSent;
