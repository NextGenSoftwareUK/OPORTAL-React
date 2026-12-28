import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import {
  NavBar,
  SideNav,
  Login,
  Signup,
  VerifyEmail,
  ResetPassword,
  ForgotPassword,
  AvatarConnect,
  AvatarProfile,
  EditAvatar,
  ViewAvatar,
  ViewAvatarKarma,
  KarmaPanel,
  KarmaToast,
  Eggs,
  Game,
  Map,
  Mission,
  Quest,
  OApp,
  NFT,
  Seeds,
  Messaging,
  HyperDrive,
  ONET,
  ONODE,
  Providers,
  ProviderDropdown,
  Wallet,
  Settings,
  Confirmation,
  ComingSoon,
  StarField,
} from '@oasisomniverse/react';

const config = {
  // Only our own live site defaults to live; dev.* uses dev; any other copy calls itself.
  apiUrl: import.meta.env.VITE_OASIS_API_URL
    || (window.location.hostname === 'react.oportal.oasisomniverse.one' ? 'https://api.web4.oasisomniverse.one'
      : /^dev\.|-dev\.vercel\.app$/i.test(window.location.hostname) ? 'https://dev.api.web4.oasisomniverse.one' : window.location.origin),
};

export default function App() {
  return (
    <HashRouter>
      <StarField />
      <NavBar config={config} />
      <SideNav config={config} />
      <ToastContainer position="bottom-right" theme="dark" />
      <Routes>
        <Route path="/" element={<Login config={config} />} />
        <Route path="/signup" element={<Signup config={config} />} />
        <Route path="/verify-email" element={<VerifyEmail config={config} />} />
        <Route path="/forgot-password" element={<ForgotPassword config={config} />} />
        <Route path="/reset-password" element={<ResetPassword config={config} />} />
        <Route path="/avatar" element={<AvatarProfile config={config} />} />
        <Route path="/avatar/edit" element={<EditAvatar config={config} />} />
        <Route path="/karma" element={<KarmaPanel config={config} />} />
        <Route path="/eggs" element={<Eggs config={config} />} />
        <Route path="/game" element={<Game config={config} />} />
        <Route path="/map" element={<Map config={config} />} />
        <Route path="/mission" element={<Mission config={config} />} />
        <Route path="/quest" element={<Quest config={config} />} />
        <Route path="/oapp" element={<OApp config={config} />} />
        <Route path="/nft" element={<NFT config={config} />} />
        <Route path="/seeds" element={<Seeds config={config} />} />
        <Route path="/messages" element={<Messaging config={config} />} />
        <Route path="/hyperdrive" element={<HyperDrive config={config} />} />
        <Route path="/onet" element={<ONET config={config} />} />
        <Route path="/onode" element={<ONODE config={config} />} />
        <Route path="/providers" element={<Providers config={config} />} />
        <Route path="/wallet" element={<Wallet config={config} />} />
        <Route path="/settings" element={<Settings config={config} />} />
      </Routes>
    </HashRouter>
  );
}
