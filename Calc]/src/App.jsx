import React, { useState } from "react"
import { FaWeight, FaRuler } from "react-icons/fa"
import { GiBodyHeight } from "react-icons/gi"
 
export default function App() {
  const [idioma, setIdioma] = useState("pt")
  const [sistema, setSistema] = useState("metric")
  const [peso, setPeso] = useState("")
  const [altura, setAltura] = useState("")
  const [imc, setImc] = useState(null)
 
  const textos = {
    pt: {
      titulo: "Calculadora de IMC",
      peso: sistema === "metric" ? "Peso (kg)" : "Peso (lb)",
      altura: sistema === "metric" ? "Altura (m)" : "Altura (in)",
      calcular: "Calcular",
      resultado: "Seu IMC é",
      classificacao: "Classificação",
      baixo: "Abaixo do peso",
      normal: "Peso normal",
      sobre: "Sobrepeso",
      obeso: "Obesidade",
      sistema: "Sistema",
      metrico: "Métrico",
      imperial: "Imperial",
      idioma: "Idioma"
    },
    eng: {
      titulo: "BMI Calculator",
      peso: sistema === "metric" ? "Weight (kg)" : "Weight (lb)",
      altura: sistema === "metric" ? "Height (m)" : "Height (in)",
      calcular: "Calculate",
      resultado: "Your BMI is",
      classificacao: "Classification",
      baixo: "Underweight",
      normal: "Normal weight",
      sobre: "Overweight",
      obeso: "Obesity",
      sistema: "System",
      metrico: "Metric",
      imperial: "Imperial",
      idioma: "Language"
    }
  }
 
  const t = textos[idioma]
 
 function calcularIMC() {
  if (!peso || !altura) return
 
  let alturaConvertida = parseFloat(altura)
  let pesoConvertido = parseFloat(peso)
 
  // Se a altura for maior que 10, converter de cm para metros
  if (sistema === "metric" && alturaConvertida > 10) {
    alturaConvertida = alturaConvertida / 100
  }
 
  let valor = 0
  if (sistema === "metric") {
    valor = pesoConvertido / (alturaConvertida * alturaConvertida)
  } else {
    valor = (703 * pesoConvertido) / (alturaConvertida * alturaConvertida)
  }
 
  setImc(valor.toFixed(2))
}
 
 
  function classificacaoIMC() {
    if (!imc) return ""
    if (imc < 18.5) return t.baixo
    if (imc < 25) return t.normal
    if (imc < 30) return t.sobre
    return t.obeso
  }
 
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-sky-200 to-blue-500 text-gray-900">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-96 text-center">
        <h1 className="text-2xl font-bold mb-6">{t.titulo}</h1>
 
        <div className="flex justify-between mb-4">
          <label className="font-semibold">{t.idioma}</label>
          <select
            className="border rounded-lg p-1"
            value={idioma}
            onChange={(e) => setIdioma(e.target.value)}
          >
            <option value="pt">PT-BR</option>
            <option value="eng">ENG</option>
          </select>
        </div>
 
        <div className="flex justify-between mb-4">
          <label className="font-semibold">{t.sistema}</label>
          <select
            className="border rounded-lg p-1"
            value={sistema}
            onChange={(e) => setSistema(e.target.value)}
          >
            <option value="metric">{t.metrico}</option>
            <option value="imperial">{t.imperial}</option>
          </select>
        </div>
 
        <div className="space-y-4 mb-4">
          <div className="flex items-center border rounded-lg p-2">
            <FaWeight className="mr-2 text-blue-600" />
            <input
              type="number"
              placeholder={t.peso}
              className="flex-1 outline-none"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
            />
          </div>
 
          <div className="flex items-center border rounded-lg p-2">
            <GiBodyHeight className="mr-2 text-blue-600" />
            <input
              type="number"
              placeholder={t.altura}
              className="flex-1 outline-none"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
            />
          </div>
        </div>
 
        <button
          onClick={calcularIMC}
          className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {t.calcular}
        </button>
 
        {imc && (
          <div className="mt-6">
            <p className="font-semibold">
              {t.resultado}: <span className="text-blue-600">{imc}</span>
            </p>
            <p>
              {t.classificacao}:{" "}
              <span className="font-semibold text-blue-600">
                {classificacaoIMC()}
              </span>
            </p>
          </div>
        )}
      </div>
 
      <footer className="mt-4 text-white opacity-70 text-sm">
        Feito em React
      </footer>
    </div>
  )
}
 