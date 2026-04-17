import NumberBall from "./NumberBall";

export default function Row655({ r }: any) {
    const nums = [r.n1, r.n2, r.n3, r.n4, r.n5, r.n6];

    const decades = r.decade.split("-");

    return (
        <tr className="hover:bg-[#1e293b] text-center">
            <td className="border p-2">{r.stt}</td>
            <td className="border p-2 text-yellow-400">{r.thu}</td>
            <td className="border p-2">{r.ngay}</td>
            <td className="border p-2 text-yellow-300">{r.ky}</td>

            {/* Numbers */}
            <td className="border p-2">
                <div className="flex justify-center gap-2">
                    {nums.map((n, i) => (
                        <NumberBall key={i} value={n} />
                    ))}
                    <NumberBall value={r.n7} type="special" />
                </div>
            </td>

            {/* 0x-5x */}
            {decades.map((d: string, i: number) => (
                <td key={i} className="border text-cyan-400 font-semibold">
                    {d}
                </td>
            ))}

            {/* DD */}
            <td className="border text-blue-400 font-bold">{r.dd}</td>

            {/* SC */}
            <td className="border text-white">{r.sc}</td>

            {/* CAM */}
            <td className="border text-yellow-400">{r.cam}</td>

            {/* SNT */}
            <td className="border text-green-400">{r.snt}</td>

            {/* XX */}
            <td className="border text-pink-400">{r.xx}</td>

            {/* KE */}
            <td className="border">{r.ke}</td>

            {/* T1 G0 P1 */}
            <td className="border">{r.t1}</td>
            <td className="border">{r.g0}</td>
            <td className="border">{r.p1}</td>

            {/* MOD */}
            <td className="border text-purple-400">{r.mod}</td>

            {/* SUM */}
            <td className="border font-bold text-yellow-300">{r.sum}</td>
        </tr>
    );
}