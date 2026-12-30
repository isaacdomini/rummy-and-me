import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Share } from '@capacitor/share';
import { StatusBar, Style } from '@capacitor/status-bar';

export const isNative = Capacitor.isNativePlatform();
export const WEB_SHARE_URL = 'https://rummyandme.tesarsoft.com/';

export async function initNative({ onBack, onUrlOpen } = {}) {
  if (!isNative) return;
  try {
    await StatusBar.setStyle({ style: Style.Dark });
    if (Capacitor.getPlatform() === 'android') {
      await StatusBar.setBackgroundColor({ color: '#1c1315' });
    }
  } catch {}
  if (onBack) {
    try {
      await App.addListener('backButton', () => {
        if (!onBack()) App.exitApp();
      });
    } catch {}
  }
  if (onUrlOpen) {
    try {
      await App.addListener('appUrlOpen', ({ url }) => {
        if (url) onUrlOpen(url);
      });
    } catch {}
    try {
      const launch = await App.getLaunchUrl();
      if (launch?.url) onUrlOpen(launch.url);
    } catch {}
  }
}

export async function shareInvite(code) {
  const url = isNative ? `${WEB_SHARE_URL}#${code}` : `${location.href.split('#')[0]}#${code}`;
  const text = `Join my table on Rummy and Me. Table code: ${code}`;
  if (isNative) {
    try {
      await Share.share({ title: 'Rummy and Me', text, url, dialogTitle: 'Invite players' });
      return null;
    } catch (e) {
      if (/cancel/i.test(e?.message || '')) return null;
    }
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Rummy and Me', text, url });
      return null;
    } catch (e) {
      if (e.name === 'AbortError') return null;
    }
  }
  return { text, url };
}
