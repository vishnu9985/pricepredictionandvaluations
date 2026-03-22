const BASE = '/api'

export async function fetchStockFull(symbol) {
  const res = await fetch(`${BASE}/stock/${encodeURIComponent(symbol)}`)
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }))
    throw new Error(err.error || `HTTP ${res.status}`)
  }
  return res.json()
}

export async function fetchLiveQuote(symbol) {
  const res = await fetch(`${BASE}/quote/${encodeURIComponent(symbol)}`)
  if (!res.ok) return null
  return res.json()
}

export async function searchStocks(query) {
  if (!query?.trim()) return []
  const res = await fetch(`${BASE}/search?q=${encodeURIComponent(query)}`)
  if (!res.ok) return []
  return res.json()
}

export async function fetchStockList() {
  const res = await fetch(`${BASE}/stocks`)
  if (!res.ok) throw new Error('Failed to load stocks')
  return res.json()
}

export const NSE_STOCKS = [
  // NIFTY 50
  { symbol:'RELIANCE.NS',    name:'Reliance Industries',           sector:'Conglomerate',       color:'#f5a623' },
  { symbol:'TCS.NS',         name:'Tata Consultancy Services',     sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'HDFCBANK.NS',    name:'HDFC Bank',                     sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'INFY.NS',        name:'Infosys',                       sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'ICICIBANK.NS',   name:'ICICI Bank',                    sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'HINDUNILVR.NS',  name:'Hindustan Unilever',            sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'ITC.NS',         name:'ITC Ltd',                       sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'SBIN.NS',        name:'State Bank of India',           sector:'Public Bank',        color:'#9b6dff' },
  { symbol:'BHARTIARTL.NS',  name:'Bharti Airtel',                 sector:'Telecom',            color:'#20c9c9' },
  { symbol:'KOTAKBANK.NS',   name:'Kotak Mahindra Bank',           sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'LT.NS',          name:'Larsen & Toubro',               sector:'Construction',       color:'#f5a623' },
  { symbol:'AXISBANK.NS',    name:'Axis Bank',                     sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'ASIANPAINT.NS',  name:'Asian Paints',                  sector:'Paints',             color:'#f04f5a' },
  { symbol:'MARUTI.NS',      name:'Maruti Suzuki',                 sector:'Automobile',         color:'#f04f5a' },
  { symbol:'SUNPHARMA.NS',   name:'Sun Pharmaceutical',            sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'TATAMOTORS.NS',  name:'Tata Motors',                   sector:'Automobile',         color:'#f04f5a' },
  { symbol:'WIPRO.NS',       name:'Wipro',                         sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'ULTRACEMCO.NS',  name:'UltraTech Cement',              sector:'Cement',             color:'#f5a623' },
  { symbol:'BAJFINANCE.NS',  name:'Bajaj Finance',                 sector:'NBFC',               color:'#f5a623' },
  { symbol:'NESTLEIND.NS',   name:'Nestle India',                  sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'TITAN.NS',       name:'Titan Company',                 sector:'Jewelry',            color:'#20c9c9' },
  { symbol:'HCLTECH.NS',     name:'HCL Technologies',              sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'BAJAJFINSV.NS',  name:'Bajaj Finserv',                 sector:'NBFC',               color:'#f5a623' },
  { symbol:'ADANIENT.NS',    name:'Adani Enterprises',             sector:'Conglomerate',       color:'#f5a623' },
  { symbol:'ADANIPORTS.NS',  name:'Adani Ports & SEZ',             sector:'Ports',              color:'#8891b0' },
  { symbol:'NTPC.NS',        name:'NTPC Ltd',                      sector:'Power',              color:'#20c9c9' },
  { symbol:'POWERGRID.NS',   name:'Power Grid Corporation',        sector:'Power',              color:'#20c9c9' },
  { symbol:'ONGC.NS',        name:'Oil & Natural Gas Corp',        sector:'Oil & Gas',          color:'#f5a623' },
  { symbol:'COALINDIA.NS',   name:'Coal India',                    sector:'Mining',             color:'#8891b0' },
  { symbol:'JSWSTEEL.NS',    name:'JSW Steel',                     sector:'Steel',              color:'#8891b0' },
  { symbol:'TATASTEEL.NS',   name:'Tata Steel',                    sector:'Steel',              color:'#8891b0' },
  { symbol:'HINDALCO.NS',    name:'Hindalco Industries',           sector:'Metals',             color:'#8891b0' },
  { symbol:'GRASIM.NS',      name:'Grasim Industries',             sector:'Diversified',        color:'#f5a623' },
  { symbol:'TECHM.NS',       name:'Tech Mahindra',                 sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'INDUSINDBK.NS',  name:'IndusInd Bank',                 sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'DIVISLAB.NS',    name:"Divi's Laboratories",           sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'DRREDDY.NS',     name:"Dr Reddy's Laboratories",       sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'CIPLA.NS',       name:'Cipla',                         sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'APOLLOHOSP.NS',  name:'Apollo Hospitals',              sector:'Healthcare',         color:'#2ecc8a' },
  { symbol:'EICHERMOT.NS',   name:'Eicher Motors',                 sector:'Automobile',         color:'#f04f5a' },
  { symbol:'BAJAJ-AUTO.NS',  name:'Bajaj Auto',                    sector:'Automobile',         color:'#f04f5a' },
  { symbol:'HEROMOTOCO.NS',  name:'Hero MotoCorp',                 sector:'Automobile',         color:'#f04f5a' },
  { symbol:'M&M.NS',         name:'Mahindra & Mahindra',           sector:'Automobile',         color:'#f04f5a' },
  { symbol:'BRITANNIA.NS',   name:'Britannia Industries',          sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'BPCL.NS',        name:'Bharat Petroleum Corp',         sector:'Oil & Gas',          color:'#f5a623' },
  { symbol:'SBILIFE.NS',     name:'SBI Life Insurance',            sector:'Insurance',          color:'#9b6dff' },
  { symbol:'HDFCLIFE.NS',    name:'HDFC Life Insurance',           sector:'Insurance',          color:'#9b6dff' },
  { symbol:'ICICIPRULI.NS',  name:'ICICI Prudential Life',         sector:'Insurance',          color:'#9b6dff' },
  { symbol:'TATACONSUM.NS',  name:'Tata Consumer Products',        sector:'FMCG',               color:'#2ecc8a' },
  // Banks
  { symbol:'BANKBARODA.NS',  name:'Bank of Baroda',                sector:'Public Bank',        color:'#9b6dff' },
  { symbol:'PNB.NS',         name:'Punjab National Bank',          sector:'Public Bank',        color:'#9b6dff' },
  { symbol:'CANBK.NS',       name:'Canara Bank',                   sector:'Public Bank',        color:'#9b6dff' },
  { symbol:'UNIONBANK.NS',   name:'Union Bank of India',           sector:'Public Bank',        color:'#9b6dff' },
  { symbol:'IDFCFIRSTB.NS',  name:'IDFC First Bank',               sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'BANDHANBNK.NS',  name:'Bandhan Bank',                  sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'FEDERALBNK.NS',  name:'Federal Bank',                  sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'RBLBANK.NS',     name:'RBL Bank',                      sector:'Private Bank',       color:'#9b6dff' },
  { symbol:'YESBANK.NS',     name:'Yes Bank',                      sector:'Private Bank',       color:'#9b6dff' },
  // NBFC & Insurance
  { symbol:'MUTHOOTFIN.NS',  name:'Muthoot Finance',               sector:'NBFC',               color:'#f5a623' },
  { symbol:'CHOLAFIN.NS',    name:'Cholamandalam Finance',         sector:'NBFC',               color:'#f5a623' },
  { symbol:'LICHSGFIN.NS',   name:'LIC Housing Finance',           sector:'NBFC',               color:'#f5a623' },
  { symbol:'LICI.NS',        name:'Life Insurance Corporation',    sector:'Insurance',          color:'#9b6dff' },
  { symbol:'ICICIGI.NS',     name:'ICICI Lombard General Ins',     sector:'Insurance',          color:'#9b6dff' },
  { symbol:'NIACL.NS',       name:'New India Assurance',           sector:'Insurance',          color:'#9b6dff' },
  // Cement
  { symbol:'AMBUJACEM.NS',   name:'Ambuja Cements',                sector:'Cement',             color:'#f5a623' },
  { symbol:'ACC.NS',         name:'ACC Ltd',                       sector:'Cement',             color:'#f5a623' },
  { symbol:'SHREECEM.NS',    name:'Shree Cement',                  sector:'Cement',             color:'#f5a623' },
  { symbol:'JKCEMENT.NS',    name:'JK Cement',                     sector:'Cement',             color:'#f5a623' },
  // Pharma
  { symbol:'LUPIN.NS',       name:'Lupin Ltd',                     sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'AUROPHARMA.NS',  name:'Aurobindo Pharma',              sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'ALKEM.NS',       name:'Alkem Laboratories',            sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'TORNTPHARM.NS',  name:'Torrent Pharmaceuticals',       sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'ABBOTINDIA.NS',  name:'Abbott India',                  sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'IPCALAB.NS',     name:'IPCA Laboratories',             sector:'Pharma',             color:'#2ecc8a' },
  { symbol:'BIOCON.NS',      name:'Biocon Ltd',                    sector:'Pharma',             color:'#2ecc8a' },
  // FMCG
  { symbol:'COLPAL.NS',      name:'Colgate-Palmolive India',       sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'MARICO.NS',      name:'Marico Ltd',                    sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'DABUR.NS',       name:'Dabur India',                   sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'EMAMILTD.NS',    name:'Emami Ltd',                     sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'GODREJCP.NS',    name:'Godrej Consumer Products',      sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'PGHH.NS',        name:'P&G Hygiene & Health',          sector:'FMCG',               color:'#2ecc8a' },
  { symbol:'VARUNBEV.NS',    name:'Varun Beverages',               sector:'Beverages',          color:'#2ecc8a' },
  { symbol:'UBL.NS',         name:'United Breweries',              sector:'Beverages',          color:'#2ecc8a' },
  { symbol:'RADICO.NS',      name:'Radico Khaitan',                sector:'Beverages',          color:'#2ecc8a' },
  // Real Estate
  { symbol:'DLF.NS',         name:'DLF Ltd',                       sector:'Real Estate',        color:'#f5a623' },
  { symbol:'GODREJPROP.NS',  name:'Godrej Properties',             sector:'Real Estate',        color:'#f5a623' },
  { symbol:'OBEROIRLTY.NS',  name:'Oberoi Realty',                 sector:'Real Estate',        color:'#f5a623' },
  { symbol:'PRESTIGE.NS',    name:'Prestige Estates',              sector:'Real Estate',        color:'#f5a623' },
  { symbol:'PHOENIXLTD.NS',  name:'Phoenix Mills',                 sector:'Real Estate',        color:'#f5a623' },
  { symbol:'LODHA.NS',       name:'Macrotech Developers (Lodha)',  sector:'Real Estate',        color:'#f5a623' },
  // Paints & Chemicals
  { symbol:'BERGEPAINT.NS',  name:'Berger Paints',                 sector:'Paints',             color:'#f04f5a' },
  { symbol:'KANSAINER.NS',   name:'Kansai Nerolac Paints',         sector:'Paints',             color:'#f04f5a' },
  { symbol:'PIDILITIND.NS',  name:'Pidilite Industries',           sector:'Chemicals',          color:'#f04f5a' },
  { symbol:'SRF.NS',         name:'SRF Ltd',                       sector:'Chemicals',          color:'#f04f5a' },
  { symbol:'AARTIIND.NS',    name:'Aarti Industries',              sector:'Chemicals',          color:'#f04f5a' },
  { symbol:'DEEPAKNTR.NS',   name:'Deepak Nitrite',                sector:'Chemicals',          color:'#f04f5a' },
  { symbol:'NAVINFLUOR.NS',  name:'Navin Fluorine',                sector:'Chemicals',          color:'#f04f5a' },
  { symbol:'TATACHEM.NS',    name:'Tata Chemicals',                sector:'Chemicals',          color:'#f04f5a' },
  { symbol:'COROMANDEL.NS',  name:'Coromandel International',      sector:'Fertilisers',        color:'#2ecc8a' },
  // IT Services
  { symbol:'MPHASIS.NS',     name:'Mphasis Ltd',                   sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'LTIM.NS',        name:'LTIMindtree',                   sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'LTTS.NS',        name:'L&T Technology Services',       sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'PERSISTENT.NS',  name:'Persistent Systems',            sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'COFORGE.NS',     name:'Coforge Ltd',                   sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'TATAELXSI.NS',   name:'Tata Elxsi',                    sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'OFSS.NS',        name:'Oracle Financial Services',     sector:'IT Services',        color:'#3d8ef0' },
  { symbol:'KPITTECH.NS',    name:'KPIT Technologies',             sector:'IT Services',        color:'#3d8ef0' },
  // Automobile & Ancillaries
  { symbol:'TVSMOTOR.NS',    name:'TVS Motor Company',             sector:'Automobile',         color:'#f04f5a' },
  { symbol:'ASHOKLEY.NS',    name:'Ashok Leyland',                 sector:'Automobile',         color:'#f04f5a' },
  { symbol:'BOSCHLTD.NS',    name:'Bosch Ltd',                     sector:'Auto Ancillary',     color:'#f04f5a' },
  { symbol:'MOTHERSON.NS',   name:'Samvardhana Motherson',         sector:'Auto Ancillary',     color:'#f04f5a' },
  { symbol:'BHARATFORG.NS',  name:'Bharat Forge',                  sector:'Auto Ancillary',     color:'#f04f5a' },
  { symbol:'MRF.NS',         name:'MRF Ltd',                       sector:'Auto Ancillary',     color:'#f04f5a' },
  { symbol:'APOLLOTYRE.NS',  name:'Apollo Tyres',                  sector:'Auto Ancillary',     color:'#f04f5a' },
  { symbol:'EXIDEIND.NS',    name:'Exide Industries',              sector:'Auto Ancillary',     color:'#f04f5a' },
  // Metals
  { symbol:'VEDL.NS',        name:'Vedanta Ltd',                   sector:'Metals',             color:'#8891b0' },
  { symbol:'SAIL.NS',        name:'Steel Authority of India',      sector:'Steel',              color:'#8891b0' },
  { symbol:'NMDC.NS',        name:'NMDC Ltd',                      sector:'Mining',             color:'#8891b0' },
  { symbol:'HINDZINC.NS',    name:'Hindustan Zinc',                sector:'Metals',             color:'#8891b0' },
  { symbol:'NATIONALUM.NS',  name:'National Aluminium',            sector:'Metals',             color:'#8891b0' },
  // Energy & Power
  { symbol:'ADANIGREEN.NS',  name:'Adani Green Energy',            sector:'Renewable Energy',   color:'#20c9c9' },
  { symbol:'TATAPOWER.NS',   name:'Tata Power Company',            sector:'Power',              color:'#20c9c9' },
  { symbol:'TORNTPOWER.NS',  name:'Torrent Power',                 sector:'Power',              color:'#20c9c9' },
  { symbol:'NHPC.NS',        name:'NHPC Ltd',                      sector:'Power',              color:'#20c9c9' },
  { symbol:'IOC.NS',         name:'Indian Oil Corporation',        sector:'Oil & Gas',          color:'#f5a623' },
  { symbol:'HINDPETRO.NS',   name:'Hindustan Petroleum Corp',      sector:'Oil & Gas',          color:'#f5a623' },
  { symbol:'GAIL.NS',        name:'GAIL India',                    sector:'Oil & Gas',          color:'#f5a623' },
  { symbol:'IGL.NS',         name:'Indraprastha Gas',              sector:'Oil & Gas',          color:'#f5a623' },
  { symbol:'MGL.NS',         name:'Mahanagar Gas',                 sector:'Oil & Gas',          color:'#f5a623' },
  { symbol:'PETRONET.NS',    name:'Petronet LNG',                  sector:'Oil & Gas',          color:'#f5a623' },
  // Capital Goods & Infrastructure
  { symbol:'ABB.NS',         name:'ABB India',                     sector:'Capital Goods',      color:'#f5a623' },
  { symbol:'SIEMENS.NS',     name:'Siemens India',                 sector:'Capital Goods',      color:'#f5a623' },
  { symbol:'HAVELLS.NS',     name:'Havells India',                 sector:'Capital Goods',      color:'#f5a623' },
  { symbol:'POLYCAB.NS',     name:'Polycab India',                 sector:'Capital Goods',      color:'#f5a623' },
  { symbol:'VOLTAS.NS',      name:'Voltas Ltd',                    sector:'Capital Goods',      color:'#f5a623' },
  { symbol:'BHEL.NS',        name:'Bharat Heavy Electricals',      sector:'Capital Goods',      color:'#8891b0' },
  { symbol:'CROMPTON.NS',    name:'Crompton Greaves Consumer',     sector:'Consumer Durables',  color:'#3d8ef0' },
  // Defence
  { symbol:'HAL.NS',         name:'Hindustan Aeronautics',         sector:'Defence',            color:'#8891b0' },
  { symbol:'BEL.NS',         name:'Bharat Electronics',            sector:'Defence',            color:'#8891b0' },
  { symbol:'MAZDOCK.NS',     name:'Mazagon Dock Shipbuilders',     sector:'Defence',            color:'#8891b0' },
  { symbol:'COCHINSHIP.NS',  name:'Cochin Shipyard',               sector:'Defence',            color:'#8891b0' },
  // Healthcare
  { symbol:'FORTIS.NS',      name:'Fortis Healthcare',             sector:'Healthcare',         color:'#2ecc8a' },
  { symbol:'MAXHEALTH.NS',   name:'Max Healthcare',                sector:'Healthcare',         color:'#2ecc8a' },
  { symbol:'METROPOLIS.NS',  name:'Metropolis Healthcare',         sector:'Healthcare',         color:'#2ecc8a' },
  { symbol:'LALPATHLAB.NS',  name:'Dr Lal PathLabs',               sector:'Healthcare',         color:'#2ecc8a' },
  // Retail & QSR
  { symbol:'DMART.NS',       name:'Avenue Supermarts (DMart)',     sector:'Retail',             color:'#20c9c9' },
  { symbol:'TRENT.NS',       name:'Trent Ltd',                     sector:'Retail',             color:'#20c9c9' },
  { symbol:'NYKAA.NS',       name:'FSN E-Commerce (Nykaa)',        sector:'Retail',             color:'#f04f5a' },
  { symbol:'BATA.NS',        name:'Bata India',                    sector:'Retail',             color:'#20c9c9' },
  { symbol:'JUBLFT.NS',      name:'Jubilant FoodWorks',            sector:'QSR',                color:'#f04f5a' },
  { symbol:'ZOMATO.NS',      name:'Zomato Ltd',                    sector:'Food Tech',          color:'#f04f5a' },
  // Telecom & Media
  { symbol:'IDEA.NS',        name:'Vodafone Idea',                 sector:'Telecom',            color:'#20c9c9' },
  { symbol:'INDUSTOWER.NS',  name:'Indus Towers',                  sector:'Telecom',            color:'#20c9c9' },
  { symbol:'TATACOMM.NS',    name:'Tata Communications',           sector:'Telecom',            color:'#20c9c9' },
  { symbol:'ZEEL.NS',        name:'Zee Entertainment',             sector:'Media',              color:'#f04f5a' },
  { symbol:'SUNTV.NS',       name:'Sun TV Network',                sector:'Media',              color:'#f04f5a' },
  { symbol:'PVRINOX.NS',     name:'PVR INOX',                      sector:'Media',              color:'#f04f5a' },
  // Internet & Fintech
  { symbol:'NAUKRI.NS',      name:'Info Edge India',               sector:'Internet',           color:'#3d8ef0' },
  { symbol:'PAYTM.NS',       name:'One97 Communications (Paytm)', sector:'Fintech',            color:'#3d8ef0' },
  { symbol:'POLICYBZR.NS',   name:'PB Fintech (Policybazaar)',     sector:'Fintech',            color:'#3d8ef0' },
  // Logistics
  { symbol:'CONCOR.NS',      name:'Container Corp of India',       sector:'Logistics',          color:'#f5a623' },
  { symbol:'BLUEDART.NS',    name:'Blue Dart Express',             sector:'Logistics',          color:'#f5a623' },
  { symbol:'IRCTC.NS',       name:'IRCTC',                         sector:'Travel & Tourism',   color:'#20c9c9' },
]
