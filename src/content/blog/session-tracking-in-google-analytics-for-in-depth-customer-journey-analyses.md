---
title: "Session Tracking in Google Analytics for in-depth Customer Journey Analyses"
date: 2022-07-01
description: "How to configure Custom Tracking in Google Tag Manager and Google Analytics to Capture Client ID, Session ID, and Hit ID"
cover: "/blog/session-tracking-in-google-analytics-for-in-depth-customer-journey-analyses/session-id-tracking-for-customer-journey-analyses.jpg"
slug: "session-tracking-in-google-analytics-for-in-depth-customer-journey-analyses"
draft: false
readingMinutes: 5
---

<p>My clients often ask me the following questions:</p>
<ul>
<li>How can I view certain events like add to baskets along with other actions of the customers in the same session?</li>
<li>What are the pain points the site users are facing and how can I understand their customer journey better?</li>
<li>What are the site journeys which ultimately lead to a conversion?</li>
</ul>
<p>With standard Google Analytics tracking, this is not as easy to answer. Yes, there are some ways to show the user flow on the site. However, it is sometimes vital to understand the more specific steps a customer accomplishes within one session. Especially UX Designers often want to understand certain sessions in more depth and engage in qualitative analysis. Because of this, analysts like me make significant efforts to improve the information gathered by Google Analytics. Creating a solid base of session analytics data is one of the greatest methods to start responding to these inquiries. Imagine being able to see a report of all the steps a user took on your website before leaving or making a purchase. That kind of data is vital for any kind of conversion optimisation and the tutorial below can get you started in the right direction.</p>
<h2 id="1st-step-creating-custom-dimensions-for-session-id-client-id-and-hit-id-in-google-analytics">1st step: Creating custom dimensions for session ID, client ID and hit ID in Google Analytics</h2>
<p>For session ID, client ID, and hit ID data buckets, we first need to create custom dimensions in Google Analytics. With the needed edit permissions for custom dimensions, you will need to complete the following things:</p>
<ol>
<li>Open <a href="https://analytics.google.com" target="_blank" rel="noopener">Google Analytics</a>) (Universal Analytics) and navigate to &ldquo;Admin&rdquo;, then go to &ldquo;Custom Definitions&rdquo; and &ldquo;Custom Dimensions&rdquo; under the property tab.</li>
</ol>
<figure><img loading="lazy" src="/blog/session-tracking-in-google-analytics-for-in-depth-customer-journey-analyses/images/universal-analytics-custom-definitions-view.jpg"
         alt="Guide how you navigate to the custom definitions view in Universal Analytics"/><figcaption>Custom definitions view</figcaption>
</figure>

<ol start="2">
<li>Click &ldquo;New Custom Dimension&rdquo; and add the first custom dimension for session ID. The scope should be &ldquo;Session&rdquo;.</li>
</ol>
<figure><img loading="lazy" src="/blog/session-tracking-in-google-analytics-for-in-depth-customer-journey-analyses/images/universal-analytics-custom-definitions-configuration.jpg"
         alt="Guide how you setup the session ID custom dimension in Universal Analytics"/><figcaption>Custom dimension settings for session ID</figcaption>
</figure>

<ol start="3">
<li>Complete the same setup steps for client ID and hit ID. For hit ID the scope needs to be &ldquo;Hit&rdquo;.</li>
</ol>
<figure><img loading="lazy" src="/blog/session-tracking-in-google-analytics-for-in-depth-customer-journey-analyses/images/universal-analytics-custom-definitions-list.jpg"
         alt="List overview of all custom dimensions in Universal Analytics"/><figcaption>List overview of all custom dimensions</figcaption>
</figure>

<ol start="4">
<li>Note down the index for each dimension. That will need to be used on the subsequent steps.</li>
</ol>
<h2 id="2nd-step-setup-a-google-tag-manager-custom-javascript-variable-to-generate-session-id-client-id-and-hit-id">2nd step: Setup a Google Tag Manager custom JavaScript variable to generate session ID, client ID and hit ID</h2>
<p>Now that the dimensions are in Google Analytics, we need to fill them with data. To achieve this, we first need to create a new variable - I call it &ldquo;Session ID / Client ID / Hit ID&rdquo; and set it up as a custom JavaScript variable. The suggest code for this variable is as follows:</p>
<pre tabindex="0"><code>
function () {
   return function (model) {
      function setClientSessionAndHitId() {

         var gaClientIdCookie = &#39;_gaclientid&#39;;
         var gaSessionIdCookie = &#39;_gasessionid&#39;;
         var gaHitIdCookie = &#39;_gahitid&#39;;
         var domainPath = (function () {
            var hostname = window.location.hostname;
            var myDomain = &#39;domain=&#39; + hostname + &#39;;path=/&#39;;
            return myDomain;
         })();

         var clientId = model.get(&#39;clientId&#39;);
         var newSessionId = (function () {
            var currentDate = (function () {
               var today = new Date();
               var dd = today.getDate().toString();
               var mm = (today.getMonth() + 1).toString();
               var yyyy = today.getFullYear().toString();
               if (dd.length &lt; 2) {
                  dd = &#39;0&#39; + dd;
               }
               if (mm.length &lt; 2) {
                  mm = &#39;0&#39; + mm;
               }
               return yyyy + mm + dd;
            })();
            var randomNumberString = Math.floor((Math.random() * 10000000) + 1).toString();
            var randomEightDigitNumber = (function () {
               if (randomNumberString.length === 8) {
                  return randomNumberString;
               } else {
                  while (randomNumberString.length &lt; 8) {
                     randomNumberString = &#39;0&#39; + randomNumberString;
                  }
                  return randomNumberString;
               }
            })();
            return currentDate + &#39;|&#39; + randomEightDigitNumber;
         })();

         var newHitId = (function () {
            var currentTime = (function () {
               var today = new Date();
               var hh = today.getHours();
               var mm = today.getMinutes();
               var ss = today.getSeconds();

               if (hh &lt; 10) {
                  hh = &#39;0&#39; + hh;
               }
               if (mm &lt; 10) {
                  mm = &#39;0&#39; + mm;
               }
               if (ss &lt; 10) {
                  ss = &#39;0&#39; + ss;
               }
               return hh + &#34;:&#34; + mm + &#34;:&#34; + ss;
            })();
            return currentTime;
         })();

         function set30MinuteCookie(cname, cvalue) {
            var d = new Date();
            d.setTime(d.getTime() + (30 * 60 * 1000));
            var expires = &#34;expires=&#34; + d.toUTCString();
            document.cookie = cname + &#34;=&#34; + cvalue + &#34;;&#34; + expires + &#34;;&#34; + domainPath;
         }

         function set10YearCookie(cname, cvalue) {
            var d = new Date();
            d.setTime(d.getTime() + (10 * 365 * 24 * 60 * 60 * 1000));
            var expires = &#34;expires=&#34; + d.toUTCString();
            document.cookie = cname + &#34;=&#34; + cvalue + &#34;;&#34; + expires + &#34;;&#34; + domainPath;
         }

         function getCookie(cname) {
            var name = cname + &#34;=&#34;;
            var decodedCookie = decodeURIComponent(document.cookie);
            var ca = decodedCookie.split(&#39;;&#39;);
            for (var i = 0; i &lt; ca.length; i++) {
               var c = ca[i];
               while (c.charAt(0) == &#39; &#39;) {
                  c = c.substring(1);
               }
               if (c.indexOf(name) == 0) {
                  return c.substring(name.length, c.length);
               }
            }
            return &#34;&#34;;
         }

         function setClientId() {
            set30MinuteCookie(gaClientIdCookie, clientId);
            model.set(&#39;dimension&#39; + 1, clientId);
         }

         function setSessionId() {
            var sessionId = getCookie(gaSessionIdCookie);
            if (sessionId === &#34;&#34;) {
               sessionId = newSessionId;
            } else {
               sessionId = sessionId;
            }
            set30MinuteCookie(gaSessionIdCookie, sessionId);
            model.set(&#39;dimension&#39; + 2, sessionId);
         }

         function setHitId() {
            set30MinuteCookie(gaHitIdCookie, newHitId);
            model.set(&#39;dimension&#39; + 3, newHitId);
         }
         setClientId();
         setSessionId();
         setHitId();
      }
      setClientSessionAndHitId();
   }
}
</code></pre><p><strong>Source: medium.com</strong></p>
<p>Make sure to check the &ldquo;model.set(&hellip;)&rdquo; part in the code and let it reflect the index from the previous step. So if session ID has index 2, then adjust the number to &ldquo;+ 2&rdquo;.</p>
<figure><img loading="lazy" src="/blog/session-tracking-in-google-analytics-for-in-depth-customer-journey-analyses/images/google-tag-manager-custom-variable-configuration.jpg"
         alt="Custom JavaScript variable configuration"/><figcaption>Custom JavaScript variable configuration</figcaption>
</figure>

<h2 id="3rd-step-setup-a-gtm-tag-to-send-the-information-to-google-analytics">3rd step: Setup a GTM tag to send the information to Google Analytics</h2>
<p>Now we need to send the ID information from the new variable to Google Analytics and make it available in the three dimensions. To do this, create a new tag with the following settings:</p>
<ul>
<li>Type &ldquo;Google Analytics: Universal Analytics&rdquo;</li>
<li>Track type &ldquo;Pageview&rdquo;</li>
<li>Tracking ID &ldquo;Your Google Analytics Tracking ID&rdquo;</li>
<li>More settings -&gt; fields to set -&gt; field name &ldquo;customTask&rdquo;, value &ldquo;{{Session ID / Client ID / Hit ID}}&rdquo;</li>
<li>Trigger &ldquo;All Pages&rdquo;</li>
</ul>
<figure><img loading="lazy" src="/blog/session-tracking-in-google-analytics-for-in-depth-customer-journey-analyses/images/google-tag-manager-tag-configuration.jpg"
         alt="Google Tag Manager tag configuration"/><figcaption>Google Tag Manager tag configuration</figcaption>
</figure>

<p>Save the settings and check if everything works. The data should flow in immediately after setup and you should be able to create custom reports in Google Analytics to see the new custom dimensions.</p>
<h2 id="conclusion">Conclusion</h2>
<p>With this guide you should relatively quickly be able to track session ID, client ID and hit ID. Using three custom dimensions and a few GTM settings, you can start tracking the data. That data will give you and your colleagues more possibilities in custom reports to analyse customer journeys.</p>
<h2 id="next-steps">Next steps</h2>
<p>Now that you know how to set up the tracking, go ahead and try it out yourself if you&rsquo;re still using Universal Analytics. With GA4, there are slightly other steps involved, but it should be a similar approach.</p>
