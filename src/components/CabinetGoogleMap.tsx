import React, { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { CLINIC_INFO, Language } from '../types';

interface CabinetGoogleMapProps {
  language: Language;
  quotaExceeded?: boolean;
}

const CabinetMarkerWithInfo: React.FC<{ isAr: boolean }> = ({ isAr }) => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: CLINIC_INFO.lat, lng: CLINIC_INFO.lng }}
        onClick={() => setInfoOpen((prev) => !prev)}
        title="DR JEDDIN YOUNES UROLOGUE — Kénitra"
      >
        <Pin background="#20C7E8" borderColor="#07182D" glyphColor="#07182D" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && (
        <InfoWindow anchor={marker} maxWidth={270} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-[#07182D] flex flex-col gap-1">
            <strong className="text-xs font-bold">
              {isAr ? 'د. يونس جدين — جراح المسالك البولية' : 'DR JEDDIN YOUNES UROLOGUE'}
            </strong>
            <span className="text-[11px] leading-snug text-[#263547]">
              {isAr ? CLINIC_INFO.addressAr : CLINIC_INFO.addressFr}
            </span>
            <span className="text-[11px] font-semibold text-[#1266B3]">
              {CLINIC_INFO.mobileDisplay} · {CLINIC_INFO.phoneFaxDisplay}
            </span>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const CabinetGoogleMap: React.FC<CabinetGoogleMapProps> = ({
  language,
  quotaExceeded = false,
}) => {
  const isAr = language === 'ar';
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="rounded-3xl bg-[#07182D] border border-[#20C7E8]/25 overflow-hidden shadow-2xl flex flex-col">
      {/* Header Strip */}
      <div className="p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#B9C8D8]/15">
        <div className="flex flex-col gap-1">
          <span className="font-display-face text-xs uppercase tracking-[0.2em] text-[#20C7E8] font-bold">
            {isAr ? 'الموقع الرسمي على خرائط جوجل' : 'Localisation Google Business Officielle'}
          </span>
          <h3 className="font-display-face text-lg md:text-xl font-bold text-[#F4F8FC]">
            {isAr
              ? 'DR JEDDIN YOUNES UROLOGUE — وسط مدينة القنيطرة'
              : 'DR JEDDIN YOUNES UROLOGUE · 380 Avenue Mohammed V, Kénitra'}
          </h3>
          <p className="text-xs text-[#B9C8D8]">
            {isAr ? CLINIC_INFO.addressAr : CLINIC_INFO.addressFr}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={CLINIC_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#20C7E8] text-[#07182D] hover:bg-[#6CE1FF] font-display-face text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[17px]">directions</span>
            <span>{isAr ? 'مسار GPS للعيادة' : 'Itinéraire GPS'}</span>
          </a>
          <a
            href={CLINIC_INFO.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#0b1c31] hover:bg-[#1266B3] border border-[#20C7E8]/35 text-[#F4F8FC] font-display-face text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[17px] text-[#20C7E8]">storefront</span>
            <span>{isAr ? 'ملف Google Business' : 'Fiche Google Business'}</span>
          </a>
        </div>
      </div>

      {/* Explicit-Height Interactive Map Container (CF2) */}
      <div className="relative w-full h-[360px] md:h-[420px] bg-[#0b1c31]">
        {apiKey && !quotaExceeded ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['marker']}
            language={isAr ? 'ar' : 'fr'}
            region="MA"
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              defaultCenter={{ lat: CLINIC_INFO.lat, lng: CLINIC_INFO.lng }}
              defaultZoom={16}
              gestureHandling="cooperative"
              className="w-full h-full"
            >
              <CabinetMarkerWithInfo isAr={isAr} />
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-4 bg-gradient-to-br from-[#07182D] via-[#0b1c31] to-[#031429]">
            <div className="h-14 w-14 rounded-2xl bg-[#20C7E8]/15 border border-[#20C7E8]/40 flex items-center justify-center text-[#20C7E8]">
              <span className="material-symbols-outlined text-[30px]">location_on</span>
            </div>
            <div className="flex flex-col gap-1 max-w-md">
              <span className="font-display-face text-base font-bold text-[#F4F8FC]">
                DR JEDDIN YOUNES UROLOGUE
              </span>
              <span className="text-xs text-[#B9C8D8]">
                {isAr ? CLINIC_INFO.addressAr : CLINIC_INFO.addressFr}
              </span>
              <span className="text-[11px] font-mono text-[#20C7E8] mt-1 tabular-nums">
                GPS : {CLINIC_INFO.lat}, {CLINIC_INFO.lng}
              </span>
            </div>
            <a
              href={CLINIC_INFO.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#20C7E8] text-[#07182D] font-display-face text-xs font-bold hover:bg-[#6CE1FF] transition-colors"
            >
              {isAr ? 'فتح الموقع مباشرة في خرائط جوجل' : 'Ouvrir sur Google Maps'}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
