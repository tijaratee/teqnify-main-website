import { Component } from 'react';
import ErrorFallback from '@/components/features/ErrorFallback';
import type { ReactNode,ErrorInfo } from 'react';
interface Props { children:ReactNode; }
interface State { failed:boolean; }
export default class ErrorBoundary extends Component<Props,State>{state:State={failed:false};static getDerivedStateFromError(){return {failed:true};}componentDidCatch(error:Error,info:ErrorInfo){console.error('Teqnify UI error',error,info);}render(){if(this.state.failed)return <ErrorFallback/>;return this.props.children;}}
