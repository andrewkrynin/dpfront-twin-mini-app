import { Button } from '@dpfront/ui/index';
import { Loader2 } from 'lucide-react';

interface CreditsCardProps {
  backgroundImage?: string;
  points: number;
  price: number | string;
  onPurchase?: () => void;
  bonusPoints?: string;
  isLoading?: boolean;
}

export function CreditsCard({
  backgroundImage,
  points,
  price,
  onPurchase,
  bonusPoints,
  isLoading,
}: CreditsCardProps) {
  return (
    <div
      className="bg-[#2b2930] overflow-clip relative rounded-2xl w-full max-w-[340px] h-[251px] mx-auto"
      data-name="Credits"
    >
      {/* Main content area with fire icon and points */}
      <div className="absolute box-border flex flex-col content-stretch flex flex-row gap-2 items-center justify-start left-[21px] p-0 top-10">
        <div className="box-border content-stretch flex flex-row gap-1.5 items-center justify-start p-0 relative shrink-0">
          <div className="relative shrink-0 size-8" data-name="solar:fire-bold">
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
          </div>
          <div className="font-space-grotesk font-bold leading-[0] relative shrink-0 text-[#ffffff] text-[32px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">{points.toLocaleString()}</p>
          </div>
        </div>
        {bonusPoints && (
          <div className="bg-[#AF6EFF] px-1.5 py-1 rounded text-white font-space-grotesk text-sm">
            Flash Sale
          </div>
        )}
      </div>

      {/* Total line under points */}
      {bonusPoints && (
        <div className="absolute left-[21px] top-[105px] font-space-grotesk text-[16px] text-[#6D859B] leading-[0]">
          <p className="leading-[normal] whitespace-pre">
            <span>{`Total: ${points} + `}</span>
            <span className="text-[#AF6EFF]">{bonusPoints} Bonus</span>
          </p>
        </div>
      )}

      {/* Background decorative fire icon */}
      <div className="absolute right-0 bottom-15 w-32 h-32 opacity-30">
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

      {/* Bottom section with price and purchase button */}
      <div className="absolute bg-[#19181d] h-[93px] left-0 right-0 overflow-clip top-[158px]">
        <div className="absolute box-border content-stretch flex flex-row gap-4 items-center justify-between left-[21px] right-[21px] p-0 top-[25px]">
          <div className="font-space-grotesk font-bold leading-[0] relative shrink-0 text-[#ffffff] text-[24px] text-left">
            <p className="block leading-[normal]">{price}</p>
          </div>
          <div
            className="h-11 relative rounded-[200px] flex-1 max-w-[180px]"
            data-name="Button 44px"
          >
            <Button
              disabled={isLoading}
              onClick={onPurchase}
              className="box-border content-stretch flex flex-row gap-2.5 h-11 items-center justify-center overflow-clip px-4 py-3.5 relative w-full bg-transparent border border-[#ffffff] border-solid rounded-[200px] shadow-[0px_2px_6px_0px_rgba(0,0,0,0.05)] hover:bg-white/10 transition-colors"
            >
              <div className="font-space-grotesk flex flex-row items-center font-bold leading-[0] relative shrink-0 text-[#ffffff] text-[16px] text-center text-nowrap">
                {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                <p className="block leading-[normal] whitespace-pre">Purchase Now</p>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
