'use client'

import { useState } from 'react'
import { 
  Folder, 
  File, 
  FileText, 
  FileImage, 
  FileVideo, 
  FileAudio,
  FileCode,
  Archive,
  MoreVertical,
  Edit2,
  Trash2,
  X,
  Check,
  FolderOpen,
  Home,
  Search,
  Grid3X3,
  List,
  Upload,
  Plus,
  Star,
  Clock,
  Filter
} from 'lucide-react'

interface FileItem {
  id: string
  name: string
  type: 'file' | 'folder'
  size?: string
  modified: string
  extension?: string
  parentId?: string
  starred?: boolean
}

const mockData: FileItem[] = [
  // Pasta raiz
  { id: '1', name: 'Documentos', type: 'folder', modified: '2024-01-15', starred: true },
  { id: '2', name: 'Imagens', type: 'folder', modified: '2024-01-14' },
  { id: '3', name: 'Vídeos', type: 'folder', modified: '2024-01-13' },
  { id: '4', name: 'Música', type: 'folder', modified: '2024-01-12', starred: true },
  { id: '5', name: 'Projetos', type: 'folder', modified: '2024-01-11' },
  
  // Arquivos na raiz
  { id: '6', name: 'README.md', type: 'file', size: '2.4 KB', modified: '2024-01-15', extension: 'md', starred: true },
  { id: '7', name: 'apresentacao.pdf', type: 'file', size: '1.2 MB', modified: '2024-01-14', extension: 'pdf' },
  { id: '8', name: 'backup.zip', type: 'file', size: '45.8 MB', modified: '2024-01-13', extension: 'zip' },
  
  // Arquivos em Documentos
  { id: '9', name: 'relatorio.docx', type: 'file', size: '856 KB', modified: '2024-01-15', extension: 'docx', parentId: '1' },
  { id: '10', name: 'planilha.xlsx', type: 'file', size: '234 KB', modified: '2024-01-14', extension: 'xlsx', parentId: '1' },
  { id: '11', name: 'notas.txt', type: 'file', size: '1.2 KB', modified: '2024-01-13', extension: 'txt', parentId: '1' },
  
  // Arquivos em Imagens
  { id: '12', name: 'foto-familia.jpg', type: 'file', size: '2.8 MB', modified: '2024-01-14', extension: 'jpg', parentId: '2' },
  { id: '13', name: 'logo.png', type: 'file', size: '145 KB', modified: '2024-01-13', extension: 'png', parentId: '2' },
  { id: '14', name: 'banner.svg', type: 'file', size: '23 KB', modified: '2024-01-12', extension: 'svg', parentId: '2' },
  
  // Arquivos em Vídeos
  { id: '15', name: 'apresentacao.mp4', type: 'file', size: '125 MB', modified: '2024-01-13', extension: 'mp4', parentId: '3' },
  { id: '16', name: 'tutorial.avi', type: 'file', size: '89 MB', modified: '2024-01-12', extension: 'avi', parentId: '3' },
  
  // Arquivos em Música
  { id: '17', name: 'musica1.mp3', type: 'file', size: '4.2 MB', modified: '2024-01-12', extension: 'mp3', parentId: '4' },
  { id: '18', name: 'podcast.wav', type: 'file', size: '12.5 MB', modified: '2024-01-11', extension: 'wav', parentId: '4' },
  
  // Arquivos em Projetos
  { id: '19', name: 'app.js', type: 'file', size: '15 KB', modified: '2024-01-11', extension: 'js', parentId: '5' },
  { id: '20', name: 'style.css', type: 'file', size: '8 KB', modified: '2024-01-10', extension: 'css', parentId: '5' },
  { id: '21', name: 'index.html', type: 'file', size: '3 KB', modified: '2024-01-09', extension: 'html', parentId: '5' },
]

export default function FileManager() {
  const [files, setFiles] = useState<FileItem[]>(mockData)
  const [currentFolder, setCurrentFolder] = useState<string | null>(null)
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [editingItem, setEditingItem] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [showDropdown, setShowDropdown] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [showStarred, setShowStarred] = useState(false)

  const getFileIcon = (extension?: string, type?: string) => {
    if (type === 'folder') return <Folder className="w-6 h-6 text-blue-500" />
    
    switch (extension) {
      case 'pdf': return <FileText className="w-6 h-6 text-red-500" />
      case 'jpg': case 'jpeg': case 'png': case 'gif': case 'svg': 
        return <FileImage className="w-6 h-6 text-emerald-500" />
      case 'mp4': case 'avi': case 'mov': case 'wmv': 
        return <FileVideo className="w-6 h-6 text-purple-500" />
      case 'mp3': case 'wav': case 'flac': case 'aac': 
        return <FileAudio className="w-6 h-6 text-orange-500" />
      case 'js': case 'ts': case 'html': case 'css': case 'json': case 'jsx': case 'tsx':
        return <FileCode className="w-6 h-6 text-indigo-500" />
      case 'zip': case 'rar': case '7z': case 'tar': 
        return <Archive className="w-6 h-6 text-amber-500" />
      case 'txt': case 'md': case 'docx': case 'doc': case 'xlsx': case 'xls':
        return <FileText className="w-6 h-6 text-slate-600" />
      default: return <File className="w-6 h-6 text-gray-500" />
    }
  }

  const getCurrentFolderItems = () => {
    let items = files.filter(file => file.parentId === currentFolder)
    
    if (searchTerm) {
      items = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    if (showStarred) {
      items = items.filter(item => item.starred)
    }
    
    return items
  }

  const getFolders = () => {
    return files.filter(file => file.type === 'folder' && !file.parentId)
  }

  const getCurrentFolderName = () => {
    if (!currentFolder) return 'Início'
    const folder = files.find(f => f.id === currentFolder)
    return folder?.name || 'Pasta'
  }

  const handleItemClick = (item: FileItem) => {
    if (item.type === 'folder') {
      setCurrentFolder(item.id)
      setSelectedItem(null)
    } else {
      setSelectedItem(selectedItem === item.id ? null : item.id)
    }
  }

  const handleRename = (id: string) => {
    const item = files.find(f => f.id === id)
    if (item) {
      setEditingItem(id)
      setEditName(item.name)
      setShowDropdown(null)
    }
  }

  const handleSaveRename = () => {
    if (editingItem && editName.trim()) {
      setFiles(files.map(file => 
        file.id === editingItem 
          ? { ...file, name: editName.trim() }
          : file
      ))
    }
    setEditingItem(null)
    setEditName('')
  }

  const handleCancelRename = () => {
    setEditingItem(null)
    setEditName('')
  }

  const handleDelete = (id: string) => {
    setFiles(files.filter(file => file.id !== id && file.parentId !== id))
    setShowDropdown(null)
    setSelectedItem(null)
  }

  const toggleStar = (id: string) => {
    setFiles(files.map(file => 
      file.id === id 
        ? { ...file, starred: !file.starred }
        : file
    ))
    setShowDropdown(null)
  }

  const currentItems = getCurrentFolderItems()
  const folders = getFolders()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="flex h-screen">
        {/* Sidebar Moderna */}
        <div className="w-72 bg-white/80 backdrop-blur-sm border-r border-white/20 shadow-xl flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600">
                <Folder className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  File Manager
                </h1>
                <p className="text-sm text-gray-500">Organize seus arquivos</p>
              </div>
            </div>
            
            {/* Botões de Ação */}
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Upload className="w-4 h-4" />
                <span className="text-sm font-medium">Upload</span>
              </button>
              <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
                <Plus className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            {/* Filtros Rápidos */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Filtros</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setShowStarred(!showStarred)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-all duration-200 ${
                    showStarred 
                      ? 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 border border-amber-200' 
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <Star className={`w-4 h-4 ${showStarred ? 'text-amber-500 fill-amber-500' : 'text-gray-400'}`} />
                  <span className="text-sm font-medium">Favoritos</span>
                </button>
                
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left hover:bg-gray-50 text-gray-700 transition-colors">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-medium">Recentes</span>
                </button>
              </div>
            </div>

            {/* Navegação de Pastas */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Pastas</h3>
              
              {/* Botão Início */}
              <button
                onClick={() => setCurrentFolder(null)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 mb-2 ${
                  currentFolder === null 
                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200 shadow-sm' 
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <Home className="w-4 h-4" />
                <span className="text-sm font-medium">Início</span>
              </button>

              {/* Lista de Pastas */}
              <div className="space-y-1">
                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    onClick={() => setCurrentFolder(folder.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group ${
                      currentFolder === folder.id 
                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200 shadow-sm' 
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    {currentFolder === folder.id ? (
                      <FolderOpen className="w-4 h-4 text-blue-500" />
                    ) : (
                      <Folder className="w-4 h-4 text-blue-500 group-hover:text-blue-600" />
                    )}
                    <span className="text-sm font-medium truncate flex-1">{folder.name}</span>
                    {folder.starred && (
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Área Principal */}
        <div className="flex-1 flex flex-col">
          {/* Header Moderno */}
          <div className="bg-white/80 backdrop-blur-sm border-b border-white/20 px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Home className="w-4 h-4" />
                <span>/</span>
                <span className="font-semibold text-gray-800 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {getCurrentFolderName()}
                </span>
              </div>

              {/* Controles */}
              <div className="flex items-center gap-3">
                {/* Busca */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar arquivos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-white/80 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64"
                  />
                </div>

                {/* Visualização */}
                <div className="flex bg-gray-100 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      viewMode === 'grid' 
                        ? 'bg-white shadow-sm text-blue-600' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      viewMode === 'list' 
                        ? 'bg-white shadow-sm text-blue-600' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Conteúdo Principal */}
          <div className="flex-1 p-6 overflow-y-auto">
            {currentItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 text-gray-500">
                <div className="p-6 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 mb-6">
                  <Folder className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {searchTerm ? 'Nenhum resultado encontrado' : 'Pasta vazia'}
                </h3>
                <p className="text-gray-500 text-center max-w-md">
                  {searchTerm 
                    ? `Não encontramos arquivos com "${searchTerm}"` 
                    : 'Não há arquivos ou pastas aqui. Faça upload de alguns arquivos para começar.'
                  }
                </p>
              </div>
            ) : (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4">
                    {currentItems.map((item) => (
                      <div
                        key={item.id}
                        className={`relative group bg-white/80 backdrop-blur-sm rounded-2xl border-2 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer ${
                          selectedItem === item.id 
                            ? 'border-blue-300 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50 scale-105' 
                            : 'border-white/50 hover:border-blue-200'
                        }`}
                        onClick={() => handleItemClick(item)}
                      >
                        {/* Estrela de Favorito */}
                        {item.starred && (
                          <div className="absolute top-3 left-3 z-10">
                            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                          </div>
                        )}

                        {/* Menu de Opções */}
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setShowDropdown(showDropdown === item.id ? null : item.id)
                            }}
                            className="p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white border border-white/50 transition-all duration-200"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-600" />
                          </button>
                          
                          {showDropdown === item.id && (
                            <div className="absolute right-0 top-12 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-white/50 py-2 z-20 min-w-[140px]">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  toggleStar(item.id)
                                }}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-3 transition-colors"
                              >
                                <Star className={`w-4 h-4 ${item.starred ? 'text-amber-400 fill-amber-400' : 'text-gray-400'}`} />
                                {item.starred ? 'Remover favorito' : 'Adicionar favorito'}
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleRename(item.id)
                                }}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-3 transition-colors"
                              >
                                <Edit2 className="w-4 h-4 text-gray-600" />
                                Renomear
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleDelete(item.id)
                                }}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-3 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                                Excluir
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Conteúdo do Item */}
                        <div className="p-5 text-center">
                          <div className="flex justify-center mb-4">
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-inner">
                              {getFileIcon(item.extension, item.type)}
                            </div>
                          </div>
                          
                          {editingItem === item.id ? (
                            <div className="space-y-3">
                              <input
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-xl text-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                autoFocus
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleSaveRename()
                                  if (e.key === 'Escape') handleCancelRename()
                                }}
                              />
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={handleSaveRename}
                                  className="p-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-700 transition-colors"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={handleCancelRename}
                                  className="p-2 rounded-xl bg-red-100 hover:bg-red-200 text-red-700 transition-colors"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <h3 className="text-sm font-semibold text-gray-800 truncate mb-2">
                                {item.name}
                              </h3>
                              <div className="space-y-1">
                                {item.size && (
                                  <p className="text-xs text-gray-500 font-medium">{item.size}</p>
                                )}
                                <p className="text-xs text-gray-400">{item.modified}</p>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 shadow-lg overflow-hidden">
                    <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 text-sm font-semibold text-gray-700">
                      <div className="col-span-6">Nome</div>
                      <div className="col-span-2">Tamanho</div>
                      <div className="col-span-3">Modificado</div>
                      <div className="col-span-1"></div>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {currentItems.map((item) => (
                        <div
                          key={item.id}
                          className={`grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 cursor-pointer transition-all duration-200 group ${
                            selectedItem === item.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                          }`}
                          onClick={() => handleItemClick(item)}
                        >
                          <div className="col-span-6 flex items-center gap-3">
                            {getFileIcon(item.extension, item.type)}
                            <div className="flex items-center gap-2">
                              {editingItem === item.id ? (
                                <div className="flex items-center gap-2">
                                  <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    autoFocus
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') handleSaveRename()
                                      if (e.key === 'Escape') handleCancelRename()
                                    }}
                                  />
                                  <button
                                    onClick={handleSaveRename}
                                    className="p-1 rounded bg-emerald-100 hover:bg-emerald-200 text-emerald-700"
                                  >
                                    <Check className="w-3 h-3" />
                                  </button>
                                  <button
                                    onClick={handleCancelRename}
                                    className="p-1 rounded bg-red-100 hover:bg-red-200 text-red-700"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </div>
                              ) : (
                                <>
                                  <span className="text-sm font-medium text-gray-800">{item.name}</span>
                                  {item.starred && (
                                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                          <div className="col-span-2 flex items-center text-sm text-gray-600">
                            {item.size || '-'}
                          </div>
                          <div className="col-span-3 flex items-center text-sm text-gray-500">
                            {item.modified}
                          </div>
                          <div className="col-span-1 flex items-center justify-end">
                            <div className="relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setShowDropdown(showDropdown === item.id ? null : item.id)
                                }}
                                className="p-1 rounded-full hover:bg-gray-200 opacity-0 group-hover:opacity-100 transition-all duration-200"
                              >
                                <MoreVertical className="w-4 h-4 text-gray-600" />
                              </button>
                              
                              {showDropdown === item.id && (
                                <div className="absolute right-0 top-8 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-20 min-w-[140px]">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      toggleStar(item.id)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-3"
                                  >
                                    <Star className={`w-4 h-4 ${item.starred ? 'text-amber-400 fill-amber-400' : 'text-gray-400'}`} />
                                    {item.starred ? 'Remover favorito' : 'Adicionar favorito'}
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleRename(item.id)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-3"
                                  >
                                    <Edit2 className="w-4 h-4 text-gray-600" />
                                    Renomear
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleDelete(item.id)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-3"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    Excluir
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}