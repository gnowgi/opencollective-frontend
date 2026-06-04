import React from 'react';
import { FormattedMessage } from 'react-intl';

/**
 * India Collective: a thin "demo / sample data" bar shown at the very top of
 * every page when the DEMO_BANNER env flag is set (whitelisted in next.config.js
 * and inlined by webpack's EnvironmentPlugin). Makes it unmistakable to invited
 * collaborators that all data is fictional. Renders nothing otherwise.
 */
export default function DemoBanner() {
  if (process.env.DEMO_BANNER !== 'true') {
    return null;
  }

  return (
    <div
      data-cy="demo-banner"
      className="w-full bg-amber-400 px-4 py-1.5 text-center text-sm font-medium text-amber-950"
    >
      <FormattedMessage
        defaultMessage="DEMO — sample data. This is a demonstration of India Collective; all accounts, contributions and balances are fictional."
        id="DemoBanner.notice"
      />
    </div>
  );
}
