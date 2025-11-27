/* eslint-disable react/prop-types */
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as XLSX from "xlsx";
import Pagination from "./Pagination";
import { extractText } from "../../../utils/helper";
import { Search, Download, Filter, ChevronDown, FileDown } from "lucide-react";

const DataTable = ({
  title,
  columns,
  data,
  pageSize = 10,
  dropdownFilters = [],
}) => {
  const [filters, setFilters] = useState({});
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const renderDropdownFilters = () => {
    return (
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col md:flex-row gap-4 mt-4 md:mt-0 md:ml-4"
          >
            {dropdownFilters.map((filterItem) => (
              <motion.div
                className="flex flex-col text-cyan-300 text-sm w-full md:w-auto"
                key={filterItem.accessor}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label className="mb-1 font-mono text-xs uppercase tracking-wider">
                  {filterItem.label}
                </label>
                <motion.select
                  className="bg-slate-800/50 border border-cyan-400/30 rounded-lg px-3 py-2 text-white backdrop-blur-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300"
                  value={filters[filterItem.accessor] || "all"}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      [filterItem.accessor]: e.target.value,
                    }))
                  }
                  whileHover={{ scale: 1.02 }}
                  whileFocus={{ scale: 1.02 }}
                >
                  <option value="all" className="bg-slate-800">All</option>
                  {filterItem.options.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-slate-800">
                      {opt.label}
                    </option>
                  ))}
                </motion.select>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  // Filter data
  const filteredData = useMemo(() => {
    let filtered = data;

    // Apply text search filter
    if (filter) {
      const lowerCaseFilter = filter.toLowerCase();
      filtered = filtered?.filter((row) =>
        columns?.some((column) => {
          const content = column.searchValue
            ? column.searchValue(row)
            : row[column.accessor]?.toString();
          return content?.toLowerCase().includes(lowerCaseFilter);
        })
      );
    }

    // Apply dropdown filters
    Object.entries(filters).forEach(([accessor, selected]) => {
      if (selected === "all") return;

      filtered = filtered.filter((row) => {
        const col = columns.find((c) => c.accessor === accessor);
        const content = col?.searchValue
          ? col.searchValue(row)
          : row[accessor]?.toString().toLowerCase();

        return content === selected;
      });
    });

    return filtered;
  }, [data, filter, filters, columns]);

  // Pagination
  const totalPages = Math.ceil(filteredData?.length / pageSize);
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredData?.slice(startIndex, startIndex + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const exportToExcel = (rows) => {
    const formattedData = rows.map((row, index) => {
      const obj = {};

      columns.forEach((col) => {
        if (col.exportable === false) return;

        let rawValue;
        if (col.cell) {
          try {
            rawValue = col.cell(row, index);
          } catch {
            rawValue = row[col.accessor];
          }
        } else {
          rawValue = row[col.accessor];
        }

        obj[col.header] = extractText(rawValue);
      });

      return obj;
    });

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    XLSX.writeFile(workbook, `${title || "data"}.xlsx`);
  };

  const tableVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300
      }
    }
  };

  return (
    <motion.div 
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Cyber Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-purple-500/3 to-blue-400/5 rounded-2xl blur-xl" />
      
      <div className="relative bg-gradient-to-br from-gray-900/80 via-slate-900/70 to-gray-800/80 backdrop-blur-2xl border border-cyan-400/20 rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden">
        {/* Header Section */}
        <motion.div 
          className="border-b border-cyan-400/20 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 p-4 sm:p-5 md:p-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <motion.div
                className="w-1.5 sm:w-2 h-6 sm:h-8 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"
                animate={{
                  scaleY: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              <h2 className="text-lg sm:text-xl md:text-2xl font-black text-white tracking-tight uppercase">
                {title}
              </h2>
            </div>

            {/* Controls Section */}
            <div className="flex flex-col md:flex-row items-center gap-3 w-full lg:w-auto">
              {/* Search Bar */}
              <motion.div 
                className="relative w-full md:w-64"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/60" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full bg-slate-800/50 border border-cyan-400/30 rounded-lg sm:rounded-xl py-2 sm:py-2.5 md:py-3 pl-9 sm:pl-10 pr-3 sm:pr-4 text-white placeholder-cyan-300/40 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 backdrop-blur-sm font-mono text-xs sm:text-sm transition-all duration-300"
                />
              </motion.div>

              {/* Filter Toggle */}
              {dropdownFilters.length > 0 && (
                <motion.button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="flex items-center gap-2 px-4 py-3 bg-cyan-400/10 border border-cyan-400/30 rounded-xl text-cyan-300 hover:bg-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Filter className="w-4 h-4" />
                  <span className="font-mono text-sm">FILTERS</span>
                  <motion.div
                    animate={{ rotate: isFilterOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </motion.button>
              )}

              {/* Export Button */}
              <motion.button
                onClick={() => exportToExcel(filteredData)}
                className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 border border-cyan-400/30 rounded-xl text-white hover:from-cyan-400/30 hover:to-purple-500/30 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-sm w-full md:w-auto justify-center"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <FileDown className="w-4 h-4" />
                <span className="font-mono text-sm font-semibold">EXPORT</span>
              </motion.button>
            </div>
          </div>

          {/* Dropdown Filters */}
          {renderDropdownFilters()}
        </motion.div>

        {/* Table Section */}
        <motion.div
          variants={tableVariants}
          initial="hidden"
          animate="visible"
          className="overflow-x-auto -mx-4 sm:mx-0"
        >
          <div className="min-w-full inline-block align-middle">
            <table className="w-full" style={{ minWidth: '1400px' }}>
              <thead>
                <tr className="border-b border-cyan-400/20">
                  {columns?.map((col, index) => (
                    <motion.th 
                      key={col.accessor} 
                      className={`p-2 sm:p-3 md:p-4 text-left text-[10px] sm:text-xs font-semibold text-cyan-300/70 uppercase tracking-wider font-mono whitespace-nowrap ${col.className || ""}`}
                      style={col.className?.includes('sticky') ? { position: 'sticky', right: 0, zIndex: 30 } : {}}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {col.header}
                    </motion.th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {paginatedData?.map((row, rowIndex) => (
                    <motion.tr
                      key={rowIndex}
                      variants={rowVariants}
                      className="border-b border-cyan-400/10 hover:bg-cyan-400/5 transition-all duration-300 group"
                      whileHover={{
                        backgroundColor: "rgba(34, 211, 238, 0.08)",
                        scale: 1.01,
                        transition: { duration: 0.2 }
                      }}
                      layout
                    >
                      {columns?.map((col) => (
                        <td
                          key={col.accessor}
                          className={`p-2 sm:p-3 md:p-4 font-mono text-xs sm:text-sm text-white/80 group-hover:text-white transition-colors duration-300 whitespace-nowrap ${col.className || ""}`}
                          style={col.className?.includes('sticky') ? { position: 'sticky', right: 0, zIndex: 20 } : {}}
                        >
                          {col.cell ? col.cell(row, rowIndex) : row[col.accessor]}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          <AnimatePresence>
            {paginatedData?.length === 0 && (
              <motion.div 
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-cyan-400/40 mb-4">
                  <Search className="w-12 h-12 mx-auto" />
                </div>
                <p className="text-cyan-300/60 font-mono text-lg">NO RESULTS FOUND</p>
                <p className="text-cyan-300/40 font-mono text-sm mt-2">Try adjusting your search or filters</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer with Pagination */}
        {(totalPages > 1 || filteredData?.length > 0) && (
          <motion.div 
            className="border-t border-cyan-400/20 bg-gradient-to-r from-cyan-400/5 to-purple-500/5 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <motion.div 
                className="text-cyan-300/60 font-mono text-sm"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {filteredData?.length} RECORDS • QUANTUM FILTERED
              </motion.div>
              
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => setCurrentPage(page)}
                />
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default DataTable;