export interface ModuleCardProps {
    moduleName?: string;
    moduleDescription?: string;
    moduleIcon?: string;
    navigateTo?: string;
    className?: string;
}

export interface ModuleGridProps {
    modules?: ModuleCardProps[];
    className?: string;
    onModuleClick?: (module: ModuleCardProps, index: number) => void;
    columns?: number;
}