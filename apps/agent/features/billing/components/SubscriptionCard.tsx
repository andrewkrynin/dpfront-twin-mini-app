'use client';

import { Button } from '@dpfront/ui/index';
import { Check, Loader2, StarsIcon } from 'lucide-react';

interface SubscriptionCardProps {
  title: string;
  price: string;
  pricePer100: string;
  period: string;
  creditsPerMonth: number;
  features?: string[];
  promo?: string;
  onSubscribe?: () => void;
  isLoading?: boolean;
  isBest?: boolean;
}

export function SubscriptionCard({
  title,
  price,
  pricePer100,
  period,
  creditsPerMonth,
  features,
  promo,
  onSubscribe,
  isLoading,
  isBest,
}: SubscriptionCardProps) {
  return (
    <div className={`w-full max-w-[340px] h-[600px] mx-auto relative`}>
      {/* Main card container */}
      <div
        className={`w-full h-full rounded-2xl bg-[#2B2930] relative overflow-hidden ${isBest ? 'border-1 border-[#AF6EFF]' : ''}`}
      >
        {isBest && (
          <div className="absolute top-0 right-0 bg-[#AF6EFF] flex gap-1 font-space-grotesk text-white text-[12px] px-2 py-1 rounded-l-2xl">
            <StarsIcon className="w-4 h-4" fill="#fff" />
            Best offer
          </div>
        )}

        {/* Background decorative fire pattern */}
        <div className="absolute right-0 top-[89px] w-32 h-32 opacity-30">
          <svg
            width="128"
            height="128"
            viewBox="0 0 96 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M64.5 18.6929C64.5002 15.211 67.9842 13.0101 70.9062 14.7095C85.6969 23.3078 106.167 41.9699 106.167 69.9253C106.167 85.3029 100.828 95.9241 93.4551 103.119C87.3236 109.102 79.7616 112.735 72.6377 114.745C74.1035 113.777 75.498 112.544 76.6934 110.986C78.9657 108.023 80.5 103.926 80.5 98.3677C80.5 91.4292 76.254 87.0776 72.7979 84.9458L72.4658 84.7466H72.4648C71.0418 83.9189 69.477 85.0031 69.3574 86.5044V86.5054C69.221 88.2862 68.2959 89.8623 67.1641 90.645C66.6035 91.0325 66.0142 91.2115 65.4541 91.1606C64.9016 91.1104 64.3161 90.831 63.7607 90.186H63.7598C61.642 87.7264 60.7344 84.0908 60.7344 81.7808V78.6343C60.7342 76.4146 58.4612 74.8313 56.4453 76.0171L56.4434 76.0181C50.3257 79.6531 42.1671 87.1719 42.167 98.3677C42.167 105.51 45.0535 110.227 48.8574 113.221C50.9677 114.882 53.3506 116.005 55.6611 116.726C48.865 116.201 39.8452 113.644 32.1807 107.459C23.4918 100.448 16.5 88.7418 16.5 69.9194C16.5001 55.7468 23.7103 46.0704 30.8643 40.3765L31.5566 39.8374C33.4661 38.3795 35.6126 38.3799 37.3564 39.3315C39.1136 40.2905 40.4789 42.2287 40.7295 44.6694L41.1875 49.1392C41.4778 51.9847 42.9199 54.5917 44.9229 56.106C46.9469 57.6361 49.5635 58.0517 52.0596 56.4292C56.6761 53.4272 59.7809 48.3458 61.7305 43.0942C63.682 37.8373 64.4999 32.3465 64.5 28.4429V18.6929Z"
              stroke="url(#paint0_linear_215_173)"
              strokeWidth="1"
            />
            <defs>
              <linearGradient
                id="paint0_linear_215_173"
                x1="61.3333"
                y1="13.6187"
                x2="61.3333"
                y2="117.333"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#EA4736" />
                <stop offset="1" stopColor="#FED654" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Header section */}
        <div className="absolute left-5 top-5">
          <h3 className="text-white font-space-grotesk text-xl font-bold">{title}</h3>
        </div>

        {/* Credits display with fire icon */}
        <div className="absolute left-5 top-[68px] flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-8">
              <svg
                width="32"
                height="33"
                viewBox="0 0 32 33"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <path
                  d="M17.1093 29.5681C21.2773 28.7334 26.6667 25.7347 26.6667 17.9814C26.6667 10.9267 21.5027 6.22807 17.7893 4.0694C16.964 3.5894 16 4.22007 16 5.1734V7.61074C16 9.5334 15.192 13.0427 12.9467 14.5027C11.8 15.2481 10.56 14.1321 10.4213 12.7721L10.3067 11.6547C10.1733 10.3561 8.85067 9.56807 7.81333 10.3601C5.948 11.7801 4 14.2734 4 17.9801C4 27.4614 11.052 29.8334 14.5773 29.8334C14.7836 29.8334 14.9987 29.8267 15.2227 29.8134C13.4813 29.6654 10.6667 28.5854 10.6667 25.0921C10.6667 22.3587 12.66 20.5121 14.1747 19.6121C14.5827 19.3721 15.0587 19.6854 15.0587 20.1587V20.9454C15.0587 21.5454 15.292 22.4854 15.8453 23.1281C16.472 23.8561 17.3907 23.0934 17.464 22.1361C17.488 21.8347 17.792 21.6427 18.0533 21.7947C18.908 22.2947 20 23.3614 20 25.0921C20 27.8227 18.4947 29.0787 17.1093 29.5681Z"
                  fill="url(#paint0_linear_215_177)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_215_177"
                    x1="15.3333"
                    y1="3.90479"
                    x2="15.3333"
                    y2="29.8334"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#EA4335" />
                    <stop offset="1" stopColor="#FFDD55" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="text-white font-space-grotesk text-[32px] font-bold">
              {creditsPerMonth.toLocaleString()}
            </span>
          </div>
          {promo && (
            <div className="bg-[#AF6EFF] px-1.5 py-1 rounded text-white font-space-grotesk text-sm">
              {promo}
            </div>
          )}
        </div>

        {/* Price */}
        <div className="absolute left-5 top-36">
          <span className="text-[#6D859B] font-space-grotesk text-base">
            {price}/per {period}
          </span>
        </div>

        {/* Bottom section with button and features */}
        <div className="absolute left-0 top-[188px] w-full h-[412px] bg-[#19181D] px-5 pt-6 pb-11">
          {/* Get Started button */}
          <div className="w-full mb-6">
            <Button
              disabled={isLoading}
              onClick={onSubscribe}
              className="w-full h-11 rounded-full bg-gradient-to-r from-[#AF6EFF] to-[#5800C3] text-white font-space-grotesk font-bold text-base hover:opacity-90 transition-opacity"
            >
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Get Started
            </Button>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[#2A3239] mb-6" />

          {/* Features list */}
          <div className="space-y-6">
            {features?.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <Check className="w-6 h-6 text-[#AF6EFF]" />
                </div>
                <span className="text-[#6D859B] font-space-grotesk text-xl leading-normal">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
