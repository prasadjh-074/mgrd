import { ASSETS } from "@/lib/scenes";
import { PRODUCT } from "@/lib/product";
import { Crop } from "@/components/Art";
import { Checkout } from "@/components/Checkout";

// Both layers put the centre of the back print on the same anchor at the same diameter.
const ANCHOR = { ax: 0.5, ay: 0.46 };
const TEE = { fx: 0.509, fy: 0.459, zoom: 1.06, ratio: 848 / 1264 };
const INK = { fx: 0.505, fy: 0.541, zoom: 6.22 };

export const ShopReveal = () => (
  <div className="shop" id="drop" data-testid="drop-section">
    <div className="shop-stage">
      <div className="shop-window" data-testid="shop-window">
        <div className="shop-photo" data-testid="tee-real-product">
          <Crop src={ASSETS.tee} alt={`${PRODUCT.name}: product photo of the back, with the MGRD monogram print.`} {...TEE} {...ANCHOR} />
        </div>
        <div className="shop-ink tone" aria-hidden="true">
          <Crop src={ASSETS.mgRoad} {...INK} {...ANCHOR} />
        </div>
        <span className="print-guide" aria-hidden="true" />
        <div className="shutter" aria-hidden="true">
          <span className="shutter-plate">
            MGRD <i>Drop 001</i>
          </span>
        </div>
        <span className="window-tag">Shop no. 001 · ಎಂ.ಜಿ ರಸ್ತೆ</span>
      </div>

      <div className="product" data-lenis-prevent>
        <p className="product-drop">{PRODUCT.drop} · The real thing</p>
        <h3 className="product-name" data-testid="product-name">{PRODUCT.name}</h3>
        <p className="product-price" data-testid="product-price">
          {PRODUCT.priceLabel} <span>incl. taxes</span>
        </p>
        <dl className="product-specs" data-testid="product-specs">
          {PRODUCT.specs.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <Checkout />
      </div>
      <div className="shop-sfx sfx" aria-hidden="true">Gashaaan</div>
    </div>
  </div>
);
