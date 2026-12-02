#!/usr/bin/env python3
"""Generate crisp SVG visual guides for the SIGEPA personal manual."""

from __future__ import annotations

from html import escape
from pathlib import Path
import textwrap


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "dist" / "assets" / "diagrams"


GUIDES = {
    "acesso": {
        "title": "Acessar o SIGEPA",
        "subtitle": "CPF + sublinhado + ponto, seguido da senha",
        "steps": [
            ("Acesse", "Abra o SIGEPA pelo endereço oficial.", "ENTRAR"),
            ("Monte o usuário", "Junte CPF + _ + três dígitos do ponto.", "CPF_PONTO"),
            ("Localize a senha", "Confira o e-mail cadastrado e a pasta de spam.", "E-MAIL"),
            ("Crie nova senha", "Use 8 ou mais caracteres, número e símbolo.", "SALVAR"),
        ],
        "check": "Somente parlamentar e assessor com perfil de gestor acessam o sistema.",
    },
    "creditos": {
        "title": "Preparar os créditos",
        "subtitle": "CEAP, CotasNet, Gabinete Digital e SIGEPA",
        "steps": [
            ("Escolha o canal", "Use CotasNet ou Crédito Aéreo no Gabinete Digital.", "CANAL"),
            ("Selecione a ação", "Transferência envia ao SIGEPA; devolução retorna à CEAP.", "AÇÃO"),
            ("Informe o valor", "Respeite o saldo disponível e o exercício correto.", "VALOR"),
            ("Confirme", "Digite a senha e conclua a movimentação.", "TRANSFERIR"),
            ("Confira o saldo", "Verifique se o crédito apareceu no destino escolhido.", "SALDO"),
        ],
        "check": "Saldo de ano anterior: faça a devolução pelo CotasNet.",
    },
    "passageiros": {
        "title": "Credenciar passageiros",
        "subtitle": "Credenciar, conferir e descredenciar",
        "steps": [
            ("Abra Passageiros", "No CotasNet, acesse a área de passageiros autorizados.", "PASSAGEIROS"),
            ("Cadastre os dados", "Preencha CPF, nome, vínculo e contato institucional.", "CADASTRAR"),
            ("Revise", "Confira grafia, documento e e-mail antes de salvar.", "REVISAR"),
            ("Confirme", "Salve e verifique se o passageiro aparece na lista.", "SALVAR"),
            ("Remova quando preciso", "Use descredenciar sem apagar o histórico da viagem.", "DESCREDENCIAR"),
        ],
        "check": "O passageiro deve estar credenciado antes da criação da reserva.",
    },
    "interface": {
        "title": "Entender a tela do SIGEPA",
        "subtitle": "Quatro registros que aparecem durante a viagem",
        "steps": [
            ("OS", "Ordem de Serviço: reúne viajante, crédito e procedimento.", "ORDEM"),
            ("RA", "Reserva Aérea: guarda trechos, tarifa e localizador.", "RESERVA"),
            ("BA", "Bilhete Aéreo: confirma emissão, número e pagamento.", "BILHETE"),
            ("AS", "Assento: mostra seleção, cobrança e cancelamento.", "ASSENTO"),
        ],
        "check": "Antes de agir, confirme o modo on-line/off-line e o status do item.",
    },
    "reservar": {
        "title": "Criar uma reserva",
        "subtitle": "Da busca de voos à Ordem de Serviço",
        "steps": [
            ("Buscar aéreo", "Informe origem, destino, datas e quantidade de viajantes.", "BUSCAR"),
            ("Comparar", "Use preço + horário e examine regras da tarifa.", "RESULTADOS"),
            ("Selecionar", "Escolha os trechos de ida e volta compatíveis.", "ESCOLHER"),
            ("Identificar", "Informe passageiro e dados de contato.", "VIAJANTE"),
            ("Finalizar", "Revise valores e crie a Ordem de Serviço.", "CRIAR OS"),
        ],
        "check": "A reserva ainda não é bilhete: prossiga para a emissão.",
    },
    "emitir": {
        "title": "Emitir o bilhete",
        "subtitle": "Fluxo automático e alternativa manual",
        "steps": [
            ("Abra a OS", "Confirme viajante, trechos, tarifa e saldo.", "ORDEM"),
            ("Tente automático", "Envie a reserva para emissão automática.", "EMITIR"),
            ("Acompanhe", "Atualize a tela e procure o item BA.", "ATUALIZAR"),
            ("Use manual se preciso", "Só avance após confirmar que não houve emissão no fornecedor.", "MANUAL"),
            ("Valide", "O BA deve aparecer com status Emitido.", "EMITIDO"),
        ],
        "check": "Nunca repita a emissão sem verificar o fornecedor ou a companhia aérea.",
    },
    "remarcar": {
        "title": "Alterar um voo",
        "subtitle": "Pesquisa, simulação e reemissão",
        "steps": [
            ("Selecione trechos", "Marque somente os segmentos que serão alterados.", "TRECHOS"),
            ("Pesquise", "Informe a nova data e consulte as opções disponíveis.", "PESQUISAR"),
            ("Simule", "Compare diferença tarifária, multa e saldo.", "SIMULAR"),
            ("Confirme", "Autorize a alteração automática ou siga o fluxo manual.", "REMARCAR"),
            ("Confira", "Atualize a RA e valide o novo bilhete.", "NOVO BA"),
        ],
        "check": "Observe o prazo operacional e as regras específicas da companhia.",
    },
    "cancelar": {
        "title": "Cancelar com segurança",
        "subtitle": "A sequência muda conforme o status da viagem",
        "steps": [
            ("Identifique o status", "Veja se existe apenas RA ou também BA emitido.", "STATUS"),
            ("Sem emissão", "Cancele a reserva diretamente na RA.", "CANCELAR RA"),
            ("Com emissão", "Siga o cancelamento do bilhete conforme a companhia.", "CANCELAR BA"),
            ("Assento pago", "Cancele o item AS quando houver cobrança separada.", "CANCELAR AS"),
            ("Atualize", "Confirme todos os status e registre o resultado.", "CONFERIR"),
        ],
        "check": "Cancelamento no mesmo dia pode seguir o fluxo de estorno.",
    },
    "reembolso": {
        "title": "Solicitar reembolso",
        "subtitle": "Escolha o canal conforme a companhia",
        "steps": [
            ("Identifique a companhia", "LATAM, AZUL e GOL usam canais diferentes.", "COMPANHIA"),
            ("Confirme o status", "Verifique cancelamento, prazo e ocorrência de no-show.", "STATUS"),
            ("Use o canal correto", "Siga chat, e-mail ou procedimento indicado no guia.", "SOLICITAR"),
            ("Aguarde atualização", "O retorno pode virar reembolso ou crédito no fornecedor.", "ACOMPANHAR"),
            ("Registre", "Guarde protocolo, valor, data e resultado.", "PROTOCOLO"),
        ],
        "check": "No-show pode gerar multa e regras diferentes para uso do crédito.",
    },
}


def lines(text: str, width: int) -> list[str]:
    return textwrap.wrap(text, width=width, break_long_words=False, break_on_hyphens=False)


def text_block(x: int, y: int, content: str, size: int, color: str, width: int, weight: int = 400, line_height: int = 30) -> str:
    parts = lines(content, width)
    tspans = "".join(
        f'<tspan x="{x}" dy="{0 if index == 0 else line_height}">{escape(part)}</tspan>'
        for index, part in enumerate(parts)
    )
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{color}">{tspans}</text>'


def render(slug: str, guide: dict) -> str:
    steps = guide["steps"]
    count = len(steps)
    card_width = 252 if count == 5 else 300
    gap = 20
    total = count * card_width + (count - 1) * gap
    start_x = (1440 - total) // 2
    card_y = 238
    card_h = 390
    chunks = []

    for index, (title, description, action) in enumerate(steps):
        x = start_x + index * (card_width + gap)
        if index:
            ax = x - gap + 3
            chunks.append(f'<path d="M {ax-10} 430 H {ax+7}" stroke="#7bb8c2" stroke-width="4" stroke-linecap="round"/>')
            chunks.append(f'<path d="M {ax+2} 423 L {ax+10} 430 L {ax+2} 437" fill="none" stroke="#7bb8c2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
        chunks.append(f'<rect x="{x}" y="{card_y}" width="{card_width}" height="{card_h}" rx="22" fill="#ffffff" stroke="#c8dfe3" stroke-width="2"/>')
        chunks.append(f'<circle cx="{x+38}" cy="{card_y+42}" r="24" fill="#168fa3"/>')
        chunks.append(f'<text x="{x+38}" y="{card_y+50}" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffff">{index+1}</text>')
        chunks.append(text_block(x+24, card_y+112, title, 25, "#102a36", 18 if count == 5 else 21, 750, 31))
        chunks.append(text_block(x+24, card_y+185, description, 19, "#536a73", 23 if count == 5 else 27, 400, 27))
        button_w = card_width - 48
        chunks.append(f'<rect x="{x+24}" y="{card_y+314}" width="{button_w}" height="52" rx="10" fill="#e6f4f6" stroke="#168fa3" stroke-width="2"/>')
        chunks.append(f'<text x="{x+card_width/2}" y="{card_y+347}" text-anchor="middle" font-size="16" font-weight="800" letter-spacing="1.4" fill="#116d7c">{escape(action)}</text>')

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="820" viewBox="0 0 1440 820" role="img" aria-labelledby="title desc">
  <title id="title">{escape(guide['title'])}</title>
  <desc id="desc">{escape(guide['subtitle'])}. {escape(guide['check'])}</desc>
  <rect width="1440" height="820" fill="#f4f8f8"/>
  <rect width="1440" height="128" fill="#102a36"/>
  <circle cx="64" cy="64" r="32" fill="#168fa3"/>
  <text x="64" y="74" text-anchor="middle" font-size="30" font-weight="800" fill="#ffffff">S</text>
  <text x="116" y="54" font-size="18" font-weight="750" letter-spacing="2" fill="#78c6d1">GUIA VISUAL VETORIAL</text>
  <text x="116" y="91" font-size="34" font-weight="800" fill="#ffffff">{escape(guide['title'])}</text>
  <text x="1376" y="70" text-anchor="end" font-size="18" fill="#b9d4d9">SIGEPA na prática · guia pessoal</text>
  <text x="720" y="187" text-anchor="middle" font-size="25" font-weight="650" fill="#35515b">{escape(guide['subtitle'])}</text>
  {''.join(chunks)}
  <rect x="110" y="676" width="1220" height="82" rx="18" fill="#fff7e5" stroke="#e5bd64" stroke-width="2"/>
  <circle cx="154" cy="717" r="22" fill="#d29a2f"/>
  <text x="154" y="725" text-anchor="middle" font-size="25" font-weight="900" fill="#ffffff">!</text>
  <text x="194" y="710" font-size="16" font-weight="800" letter-spacing="1.3" fill="#875f13">CONFIRA ANTES DE CONCLUIR</text>
  <text x="194" y="739" font-size="21" fill="#5d4a25">{escape(guide['check'])}</text>
  <text x="720" y="794" text-anchor="middle" font-size="14" letter-spacing="1.1" fill="#6f838a">ILUSTRAÇÃO ORIENTATIVA · SEM IDENTIDADE INSTITUCIONAL · CONFIRA OS RÓTULOS NA VERSÃO ATUAL DO SISTEMA</text>
</svg>'''


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for slug, guide in GUIDES.items():
        (OUT / f"{slug}.svg").write_text(render(slug, guide), encoding="utf-8")
    print(f"Generated {len(GUIDES)} vector guides in {OUT}")


if __name__ == "__main__":
    main()
