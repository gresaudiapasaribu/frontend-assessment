import { useLoaderData, useSearchParams } from "react-router-dom";
import { CiMap } from "react-icons/ci";
import { FaCity } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { RxReset } from "react-icons/rx";
import { BiWorld } from "react-icons/bi";
import { MdArrowDropDown } from "react-icons/md";
type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  name: string;
  province_id: number;
};

type District = {
  id: number;
  name: string;
  regency_id: number;
};
export async function loader() {
  const res = await fetch("/data/indonesia_regions.json");

  if (!res.ok) {
    throw new Error("gagal nge fetch wilayah");
  }

  const data = await res.json();
  return data;
}
const FilterPage = () => {
  const { provinces, regencies, districts } = useLoaderData() as {
    provinces: Province[];
    regencies: Regency[];
    districts: District[];
  };
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedProvinsi = searchParams.get("province");
  const selectedKota = searchParams.get("regency");
  const selectedKecamatan = searchParams.get("district");
  const provinceId = selectedProvinsi ? Number(selectedProvinsi) : undefined;
  const regencyId = selectedKota ? Number(selectedKota) : undefined;
  const districtId = selectedKecamatan ? Number(selectedKecamatan) : undefined;
  const updateParams = (params: Record<string, string>) => {
    setSearchParams(params);
  };
  const filteredRegencies = provinceId
    ? regencies.filter((r) => r.province_id === provinceId)
    : [];

  const filteredDistricts = regencyId
    ? districts.filter((d) => d.regency_id === regencyId)
    : [];
  const currentProvinsi = provinces.find((p) => p.id === provinceId);
  const currentKota = regencies.find((r) => r.id === regencyId);
  const currentKecamatan = districts.find((d) => d.id === districtId);
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white p-6">
        <h1 className="flex items-center gap-3 font-bold">
          <BiWorld className="text-blue-500 text-2xl"/> Frontend Assesment
        </h1>
        <h2 className="text-gray-400 text-sm font-semibold mb-2 mt-10">
          FILTER WILAYAH
        </h2>

        {/* PROVINSI */}
        <div className="relative">
          <label className=" flex items-center gap-3 text-gray-500 text-sm my-1">
            <CiMap className="text-lg" /> PROVINSI
          </label>
          <select
            value={selectedProvinsi || ""}
            name="province"
            onChange={(e) => updateParams({ province: e.target.value })}
            className="appearance-none  outline-0 w-full border rounded-2xl px-3 py-2 pr-10 bg-white"
          >
            <option value=""> Pilih Provinsi </option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute text-lg top-9 right-3 flex items-center text-gray-500">
            <MdArrowDropDown />
          </div>
        </div>

        {/* KOTA/KABUPATEN */}
        {selectedProvinsi && (
          <div className="relative my-6">
            <label className=" flex items-center gap-3 text-gray-500 text-sm my-1">
              <FaCity className="text-lg" /> KOTA/KABUPATEN
            </label>
            <select
              value={selectedKota || ""}
            name="regency"
              onChange={(e) =>
                updateParams({
                  province: String(selectedProvinsi),
                  regency: e.target.value,
                })
              }
              className="appearance-none  outline-0 w-full border rounded-2xl p-2"
            >
              <option value="">Pilih Kota/Kabupaten</option>
              {filteredRegencies.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute text-lg top-9 right-3 flex items-center text-gray-500">
              <MdArrowDropDown />
            </div>
          </div>
        )}

        {/* KECAMATAN */}
        {selectedKota && (
          <div className="relative">
            <label className=" flex items-center gap-3 text-gray-500 text-sm my-1">
              <FiMapPin className="text-lg" /> KECAMATAN
            </label>
            <select
              value={selectedKecamatan || ""}
              name="district"
              onChange={(e) =>
                updateParams({
                  province: String(selectedProvinsi),
                  regency: String(selectedKota),
                  district: e.target.value,
                })
              }
              className="appearance-none  w-full outline-0 border rounded-2xl p-2"
            >
              <option value="">Pilih Kecamatan</option>
              {filteredDistricts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute text-lg top-9 right-3 flex items-center text-gray-500">
              <MdArrowDropDown />
            </div>
          </div>
        )}

        <button
          onClick={() => setSearchParams({})}
          className="w-full flex items-center justify-center gap-5 border border-blue-500 rounded-2xl px-4 py-2 mt-6 hover:bg-blue-50 transition"
        >
          <RxReset /> RESET
        </button>
      </aside>

      {/* kontent utama*/}
      <main className="flex-1 p-4 md:p-8">
        {/* Breadcrumb */}
        <div className="breadcrumb text-sm text-gray-400 mb-6">
          Indonesia
          {currentProvinsi && (
            <>
              <span className="text-gray-400">&gt;</span>
              <span
                className={
                  !currentKota
                    ? "text-blue-500 font-semibold"
                    : "text-gray-400"
                }
              >
                {currentProvinsi.name}
              </span>
            </>
          )}
          {currentKota && (
            <>
              <span className="text-gray-400">&gt;</span>
              <span
                className={
                  !currentKecamatan
                    ? "text-blue-500 font-semibold"
                    : "text-gray-400"
                }
              >
                {currentKota.name}
              </span>
            </>
          )}
          {currentKecamatan && (
            <>
              <span className="text-gray-400">&gt;</span>
              <span className="text-blue-500 font-semibold">
                {currentKecamatan.name}
              </span>
            </>
          )}
        </div>

        {/* wilayah yng dipilih */}
        <div className="mt-20 space-y-20">
          {!currentProvinsi && (
            <div className="text-center text-gray-400">
              <h1 className="text-2xl font-semibold">Silakan pilih wilayah</h1>
            </div>
          )}
          {currentProvinsi && (
            <div className="text-center">
              <p className="text-sm text-blue-500">PROVINSI</p>
              <h1 className="text-4xl font-bold">{currentProvinsi.name}</h1>
            </div>
          )}
          {currentKota && (
            <div className="text-center">
              <p className="text-sm text-blue-500">KOTA / KABUPATEN</p>
              <h2 className="text-4xl font-bold">{currentKota.name}</h2>
            </div>
          )}
          {currentKecamatan && (
            <div className="text-center">
              <p className="text-sm text-blue-500">KECAMATAN</p>
              <h3 className="text-4xl font-bold">{currentKecamatan.name}</h3>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default FilterPage;
