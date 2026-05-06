import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { LayoutGrid, Table, Filter, X } from 'lucide-react';
import './Masterplan.css';

const rawPlots = [
  // Outer Roads (RCC)
  { id: 'Road_Left', isRoad: true, width: 1, height: 18, x: 0, y: 0, label: '15M TP ROAD' },
  { id: 'Road_Top', isRoad: true, width: 15, height: 1, x: 0, y: 0, label: '' },
  { id: 'Road_Bottom', isRoad: true, width: 15, height: 1, x: 0, y: 17, label: '15M TP ROAD' },
  { id: 'Road_Right', isRoad: true, width: 1, height: 18, x: 14, y: 0, label: 'UDHNA-SACHIN HWY' },
  
  // Central Road
  { id: 'Road_30FT', isRoad: true, width: 1, height: 16, x: 5, y: 1, label: '30FT WIDE ROAD' },

  // Top Left Common Plot
  { id: 'UC.O.P-2', isCommon: true, width: 4, height: 2, x: 1, y: 1, label: 'C.O.P-2' },

  // Left Block
  { id: 'U14', width: 2, height: 1, x: 1, y: 3, area: '59\'10"X25\'', sector: 'Textile' },
  { id: 'U13', width: 2, height: 1, x: 3, y: 3, area: '59\'10"X25\'', sector: 'Textile' },
  { id: 'U15', width: 2, height: 1, x: 1, y: 4, area: '59\'11"X20\'', sector: 'Engineering' },
  { id: 'U12', width: 2, height: 1, x: 3, y: 4, area: '59\'11"X20\'', sector: 'Engineering' },
  { id: 'U16', width: 2, height: 1, x: 1, y: 5, area: '60\'X20\'', sector: 'Textile' },
  { id: 'U11', width: 2, height: 1, x: 3, y: 5, area: '60\'X20\'', sector: 'Automobile' },
  { id: 'U17', width: 2, height: 1, x: 1, y: 6, area: '60\'1"X20\'', sector: 'Engineering' },
  { id: 'U10', width: 2, height: 1, x: 3, y: 6, area: '60\'1"X20\'', sector: 'Warehouse' },
  { id: 'U18', width: 2, height: 1, x: 1, y: 7, area: '60\'1"X20\'', sector: 'Warehouse' },
  { id: 'U9',  width: 2, height: 1, x: 3, y: 7, area: '60\'1"X20\'', sector: 'Textile' },
  { id: 'U19', width: 2, height: 1, x: 1, y: 8, area: '60\'2"X20\'', sector: 'Textile' },
  { id: 'U8',  width: 2, height: 1, x: 3, y: 8, area: '60\'2"X20\'', sector: 'Laboratory' },
  { id: 'U20', width: 2, height: 1, x: 1, y: 9, area: '60\'3"X20\'', sector: 'Engineering' },
  { id: 'U7',  width: 2, height: 1, x: 3, y: 9, area: '60\'3"X20\'', sector: 'Engineering' },
  { id: 'U21', width: 2, height: 1, x: 1, y: 10, area: '60\'4"X20\'', sector: 'Warehouse' },
  { id: 'U6',  width: 2, height: 1, x: 3, y: 10, area: '60\'4"X20\'', sector: 'Textile' },
  { id: 'U22', width: 2, height: 1, x: 1, y: 11, area: '54\'10"X33\'', sector: 'Warehouse' },
  { id: 'U5',  width: 2, height: 1, x: 3, y: 11, area: '56\'3"X26\'3"', sector: 'Electronics' },
  { id: 'U23', width: 2, height: 1, x: 1, y: 12, area: '50\'9"X21\'8"', sector: 'Textile' },
  { id: 'U4',  width: 2, height: 1, x: 3, y: 12, area: '50\'9"X21\'8"', sector: 'Engineering' },
  { id: 'U24', width: 2, height: 1, x: 1, y: 13, area: '47\'7"X21\'8"', sector: 'Automobile' },
  { id: 'U3',  width: 2, height: 1, x: 3, y: 13, area: '47\'7"X21\'8"', sector: 'Textile' },
  { id: 'U25', width: 2, height: 1, x: 1, y: 14, area: '44\'5"X21\'8"', sector: 'Warehouse' },
  { id: 'U2',  width: 2, height: 1, x: 3, y: 14, area: '44\'5"X21\'8"', sector: 'Logistics' },
  { id: 'U1',  width: 4, height: 2, x: 1, y: 15, area: '82\'5"X25\'', sector: 'Warehouse' },

  // Middle Block (Top)
  { id: 'U26', width: 5, height: 1, x: 6, y: 1, area: '88\'11"X25\'', sector: 'Warehouse' },
  { id: 'U27', width: 5, height: 1, x: 6, y: 2, area: '90\'X20\'', sector: 'Textile' },
  { id: 'U28', width: 5, height: 1, x: 6, y: 3, area: '91\'X20\'', sector: 'Engineering' },
  { id: 'U29', width: 5, height: 1, x: 6, y: 4, area: '92\'X20\'', sector: 'Textile' },
  
  // Center Common Plot
  { id: 'UC.O.P-1', isCommon: true, width: 5, height: 2, x: 6, y: 5, label: 'C.O.P-1' },

  // Middle Block (Bottom)
  { id: 'U30', width: 5, height: 1, x: 6, y: 7, area: '95\'2"X23\'', sector: 'Logistics' },
  { id: 'U31', width: 5, height: 1, x: 6, y: 8, area: '105\'8"X20\'', sector: 'Warehouse' },
  { id: 'U32', width: 5, height: 1, x: 6, y: 9, area: '97\'3"X20\'', sector: 'Engineering' },
  { id: 'U33', width: 5, height: 1, x: 6, y: 10, area: '99\'2"X20\'', sector: 'Textile' },

  // Bottom Right Vertical Plots
  { id: 'U34', width: 1, height: 5, x: 6, y: 11, area: '20\'X95\'', sector: 'Laboratory' },
  { id: 'U35', width: 1, height: 5, x: 7, y: 11, area: '20\'X93\'1"', sector: 'Electronics' },
  { id: 'U36', width: 1, height: 5, x: 8, y: 11, area: '20\'X91\'2"', sector: 'Automobile' },
  { id: 'U37', width: 1, height: 5, x: 9, y: 11, area: '20\'X89\'3"', sector: 'Engineering' },
  { id: 'U38', width: 1, height: 5, x: 10, y: 11, area: '20\'X87\'4"', sector: 'Textile' },

  // Right Edge Vertical Plots
  { id: 'U39', width: 1, height: 6, x: 11, y: 10, area: '22\'11"X125\'8"', sector: 'Warehouse' },
  { id: 'U40', width: 1, height: 6, x: 12, y: 10, area: '22\'11"X106\'3"', sector: 'Logistics' },
  { id: 'U41', width: 1, height: 5, x: 13, y: 11, area: '23\'7"X83\'3"', sector: 'Warehouse' },
];

// Default fallback statuses (used if server is unreachable)
const DEFAULT_RESERVED = [4, 12, 27, 39];
const DEFAULT_SOLD = [1, 22, 33, 40, 41];

const applyStatuses = (rawPlots, serverStatuses) => {
  const statusMap = {};
  if (serverStatuses && serverStatuses.length > 0) {
    serverStatuses.forEach(p => { statusMap[p.plot_id] = p.status; });
  }
  return rawPlots.map(p => {
    if (p.isRoad || p.isCommon) return p;
    if (statusMap[p.id]) return { ...p, status: statusMap[p.id] };
    // Fallback
    const idNum = parseInt(p.id.replace('U', ''), 10);
    let status = 'Available';
    if (DEFAULT_RESERVED.includes(idNum)) status = 'Reserved';
    if (DEFAULT_SOLD.includes(idNum)) status = 'Sold';
    return { ...p, status };
  });
};

const sectorOptions = ['All', 'Textile', 'Engineering', 'Automobile', 'Warehouse', 'Logistics', 'Laboratory', 'Electronics'];

const Masterplan = ({ onPlotClick }) => {
  const [hoveredPlot, setHoveredPlot] = useState(null);
  const [viewMode, setViewMode] = useState('map');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [serverStatuses, setServerStatuses] = useState([]);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  // Fetch live plot statuses from backend
  useEffect(() => {
    fetch('/api/plots')
      .then(r => r.json())
      .then(data => setServerStatuses(data))
      .catch(() => console.warn('Backend not reachable — using fallback plot statuses'));
  }, []);

  const plots = useMemo(() => applyStatuses(rawPlots, serverStatuses), [serverStatuses]);

  const stats = useMemo(() => {
    let available = 0, reserved = 0, sold = 0;
    plots.forEach(p => {
      if (p.status === 'Available') available++;
      if (p.status === 'Reserved') reserved++;
      if (p.status === 'Sold') sold++;
    });
    return { available, reserved, sold };
  }, [plots]);

  const filteredPlots = useMemo(() => {
    return plots.filter(p => {
      if (p.isRoad || p.isCommon) return true;
      if (sectorFilter !== 'All' && p.sector !== sectorFilter) return false;
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      return true;
    });
  }, [plots, sectorFilter, statusFilter]);

  const saleablePlots = plots.filter(p => !p.isRoad && !p.isCommon);
  const filteredSaleablePlots = saleablePlots.filter(p => {
    if (sectorFilter !== 'All' && p.sector !== sectorFilter) return false;
    if (statusFilter !== 'All' && p.status !== statusFilter) return false;
    return true;
  });

  const hasFilters = sectorFilter !== 'All' || statusFilter !== 'All';

  return (
    <section id="masterplan" className="masterplan-section grid-bg" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="masterplan-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="masterplan-header-text">
            <span className="section-tag">PLOT INVENTORY</span>
            <h2 className="section-title">Find your plot.</h2>
            <p className="section-subtitle">41 plots across 8 sectors. Click any plot to enquire.</p>
          </div>

          <div className="masterplan-controls">
            {/* Legends */}
            <div className="status-legend">
              <div className="legend-item">
                <span className="status-dot dot-available" /> {stats.available} Available
              </div>
              <div className="legend-item">
                <span className="status-dot dot-reserved" /> {stats.reserved} On Hold
              </div>
              <div className="legend-item">
                <span className="status-dot dot-sold" /> {stats.sold} Sold
              </div>
            </div>

            {/* Filters */}
            <div className="filter-row">
              <div className="filter-group">
                <Filter size={14} />
                <select
                  value={sectorFilter}
                  onChange={(e) => setSectorFilter(e.target.value)}
                  className="filter-select"
                >
                  {sectorOptions.map(s => (
                    <option key={s} value={s}>{s === 'All' ? 'All Sectors' : s}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="filter-select"
                >
                  <option value="All">All Status</option>
                  <option value="Available">Available</option>
                  <option value="Reserved">On Hold</option>
                  <option value="Sold">Sold</option>
                </select>
              </div>

              {hasFilters && (
                <button className="filter-clear" onClick={() => { setSectorFilter('All'); setStatusFilter('All'); }}>
                  <X size={14} /> Clear
                </button>
              )}
            </div>

            {/* View Toggle */}
            <div className="view-toggle">
              <button className={viewMode === 'map' ? 'active' : ''} onClick={() => setViewMode('map')}>
                <LayoutGrid size={16} /> Map
              </button>
              <button className={viewMode === 'table' ? 'active' : ''} onClick={() => setViewMode('table')}>
                <Table size={16} /> Table
              </button>
            </div>
          </div>
        </motion.div>

        {/* Map View */}
        {viewMode === 'map' ? (
          <motion.div
            className="map-container"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="isometric-map">
              {filteredPlots.map((plot) => {
                const isFiltered = !plot.isRoad && !plot.isCommon &&
                  ((sectorFilter !== 'All' && plot.sector !== sectorFilter) ||
                   (statusFilter !== 'All' && plot.status !== statusFilter));

                return (
                  <div
                    key={plot.id}
                    className={`map-cell ${plot.isRoad ? 'road' : plot.isCommon ? 'common-plot' : 'plot'} ${plot.status ? plot.status.toLowerCase() : ''} ${hoveredPlot === plot.id ? 'hovered' : ''} ${isFiltered ? 'dimmed' : ''}`}
                    style={{
                      gridColumn: `${plot.x + 1} / span ${plot.width}`,
                      gridRow: `${plot.y + 1} / span ${plot.height}`
                    }}
                    onMouseEnter={() => !plot.isRoad && !plot.isCommon && setHoveredPlot(plot.id)}
                    onMouseLeave={() => setHoveredPlot(null)}
                    onClick={() => !plot.isRoad && !plot.isCommon && plot.status !== 'Sold' && onPlotClick(plot)}
                  >
                    {plot.isRoad || plot.isCommon ? (
                      <span className={plot.isRoad ? 'road-label' : 'common-label'}>{plot.label}</span>
                    ) : (
                      <>
                        <div className="plot-content">
                          <span className="plot-id">{plot.id.replace('U', '')}</span>
                          <span className="plot-area-label">{plot.area}</span>
                        </div>
                        <AnimatePresence>
                          {hoveredPlot === plot.id && (
                            <motion.div
                              className={`tooltip glass-panel`}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.2 }}
                            >
                              <strong>Plot {plot.id}</strong>
                              <span className="tooltip-area">{plot.area}</span>
                              <span className="tooltip-sector">{plot.sector}</span>
                              <span className={`tooltip-status status-${plot.status.toLowerCase()}`}>
                                {plot.status === 'Reserved' ? 'On Hold' : plot.status}
                              </span>
                              {plot.status !== 'Sold' && (
                                <span className="tooltip-action">Click to Enquire →</span>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </div>
                );
              })}

              {/* Render dimmed plots that were filtered out */}
              {plots.filter(p => !p.isRoad && !p.isCommon && !filteredPlots.includes(p)).map(plot => (
                <div
                  key={plot.id}
                  className="map-cell plot dimmed"
                  style={{
                    gridColumn: `${plot.x + 1} / span ${plot.width}`,
                    gridRow: `${plot.y + 1} / span ${plot.height}`
                  }}
                >
                  <div className="plot-content">
                    <span className="plot-id">{plot.id.replace('U', '')}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* Table View */
          <motion.div
            className="table-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Plot No.</th>
                  <th>Dimensions</th>
                  <th>Sector</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredSaleablePlots.map(plot => (
                  <tr key={plot.id} className={plot.status === 'Sold' ? 'row-sold' : ''}>
                    <td>
                      <span className="table-plot-id">{plot.id}</span>
                    </td>
                    <td>{plot.area}</td>
                    <td>
                      <span className="table-sector">{plot.sector}</span>
                    </td>
                    <td>
                      <span className={`status-badge status-${plot.status.toLowerCase()}`}>
                        {plot.status === 'Reserved' ? 'On Hold' : plot.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-enquire-small"
                        disabled={plot.status === 'Sold'}
                        onClick={() => onPlotClick(plot)}
                      >
                        {plot.status === 'Sold' ? 'SOLD' : 'ENQUIRE'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Masterplan;
